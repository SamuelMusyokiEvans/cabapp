import secrets
from pathlib import Path
from typing import Optional

from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

from backend.db import get_conn, init_db
from backend.mpesa import trigger_stk_push

ROOT_DIR = Path(__file__).resolve().parent.parent

app = FastAPI(title="GoCab Kenya API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def startup_event():
    init_db()


# Ensure SQLite is initialized in serverless environments (e.g. Vercel)
init_db()


# ---------- Pydantic Schemas ----------
class AuthPayload(BaseModel):
    name: Optional[str] = "Faith Mutua"
    phone: str
    role: str = "customer"
    city: str = "Mwingi"


class CreateRidePayload(BaseModel):
    customer_id: Optional[str] = "CUS-101"
    customer_name: str
    pickup: str
    destination: str
    category: str
    fare: int
    payment_method: str = "M-Pesa"


class RideStatusPayload(BaseModel):
    status: str
    driver_id: Optional[str] = None
    driver_name: Optional[str] = None
    rating: Optional[int] = None
    comment: Optional[str] = None


class StkPushPayload(BaseModel):
    ride_id: str
    customer_name: str
    phone: str
    amount: int


class CategoryFarePayload(BaseModel):
    base_fare: Optional[int] = None
    per_km: Optional[int] = None
    min_fare: Optional[int] = None


class VerifyDriverPayload(BaseModel):
    status: str


class SettingsPayload(BaseModel):
    commission_rate: Optional[int] = None
    mpesa_paybill: Optional[str] = None


# ---------- API Endpoints ----------
@app.get("/api/health")
def health():
    return {"status": "ok", "service": "GoCab Kenya API"}


@app.get("/api/bootstrap")
def bootstrap():
    conn = get_conn()
    customers = [dict(r) for r in conn.execute("SELECT * FROM users ORDER BY created_at DESC").fetchall()]
    drivers_raw = [dict(r) for r in conn.execute("SELECT * FROM drivers").fetchall()]
    drivers = [
        {
            "id": d["id"],
            "name": d["name"],
            "phone": d["phone"],
            "city": d["city"],
            "vehicle": d["vehicle"],
            "plate": d["plate"],
            "category": d["category"],
            "rating": d["rating"],
            "trips": d["trips"],
            "earnings": d["earnings"],
            "status": d["status"],
            "online": bool(d["online"]),
            "docs": {
                "nationalId": d["doc_national_id"],
                "drivingLicense": d["doc_license"],
                "ntsa": d["doc_ntsa"],
                "insurance": d["doc_insurance"],
            },
        }
        for d in drivers_raw
    ]
    categories = [
        {
            "id": c["id"],
            "name": c["name"],
            "eta": c["eta"],
            "seats": c["seats"],
            "baseFare": c["base_fare"],
            "perKm": c["per_km"],
            "minFare": c["min_fare"],
            "multiplier": c["multiplier"],
            "desc": c["description"],
        }
        for c in conn.execute("SELECT * FROM ride_categories").fetchall()
    ]
    rides = [
        {
            "id": r["id"],
            "customer": r["customer_name"],
            "driver": r["driver_name"] or "Unassigned",
            "pickup": r["pickup"],
            "destination": r["destination"],
            "category": r["category"],
            "fare": r["fare"],
            "payment": r["payment_method"],
            "status": r["status"],
            "date": r["created_at"],
            "rating": r["rating"],
        }
        for r in conn.execute("SELECT * FROM rides ORDER BY rowid DESC").fetchall()
    ]
    payments = [
        {
            "id": p["id"],
            "rideId": p["ride_id"],
            "customer": p["customer_name"],
            "method": p["method"],
            "code": p["code"],
            "amount": p["amount"],
            "status": p["status"],
            "date": p["created_at"],
        }
        for p in conn.execute("SELECT * FROM payments ORDER BY rowid DESC").fetchall()
    ]
    settings_rows = {r["key"]: r["value"] for r in conn.execute("SELECT * FROM settings").fetchall()}
    conn.close()
    return {
        "customers": customers,
        "drivers": drivers,
        "categories": categories,
        "rides": rides,
        "payments": payments,
        "commissionRate": int(settings_rows.get("commission_rate", 15)),
        "mpesaPaybill": settings_rows.get("mpesa_paybill", "522533"),
    }


@app.post("/api/auth/login")
def login_or_register(payload: AuthPayload):
    conn = get_conn()
    existing = conn.execute("SELECT * FROM users WHERE phone = ?", (payload.phone,)).fetchone()
    if existing:
        user = dict(existing)
        conn.close()
        return {"user": user, "isNew": False}

    new_id = f"CUS-{secrets.randbelow(899) + 100}"
    conn.execute(
        "INSERT INTO users (id, name, phone, city, role) VALUES (?, ?, ?, ?, ?)",
        (new_id, payload.name or "GoCab User", payload.phone, payload.city, payload.role),
    )
    conn.commit()
    user = dict(conn.execute("SELECT * FROM users WHERE id = ?", (new_id,)).fetchone())
    conn.close()
    return {"user": user, "isNew": True}


@app.post("/api/rides")
def create_ride(payload: CreateRidePayload):
    conn = get_conn()
    ride_id = f"GC-{secrets.randbelow(8999) + 1000}"
    conn.execute(
        """INSERT INTO rides (id, customer_id, customer_name, driver_id, driver_name, pickup, destination, category, fare, payment_method, status, created_at)
           VALUES (?, ?, ?, NULL, NULL, ?, ?, ?, ?, ?, 'Requested', 'Just now')""",
        (
            ride_id,
            payload.customer_id,
            payload.customer_name,
            payload.pickup,
            payload.destination,
            payload.category,
            payload.fare,
            payload.payment_method,
        ),
    )
    conn.commit()
    conn.close()
    return {"id": ride_id, "status": "Requested"}


@app.patch("/api/rides/{ride_id}/status")
def update_ride_status(ride_id: str, payload: RideStatusPayload):
    conn = get_conn()
    row = conn.execute("SELECT * FROM rides WHERE id = ?", (ride_id,)).fetchone()
    if not row:
        conn.close()
        raise HTTPException(status_code=404, detail="Ride not found")

    conn.execute(
        """UPDATE rides
           SET status = ?,
               driver_id = COALESCE(?, driver_id),
               driver_name = COALESCE(?, driver_name),
               rating = COALESCE(?, rating),
               comment = COALESCE(?, comment)
           WHERE id = ?""",
        (payload.status, payload.driver_id, payload.driver_name, payload.rating, payload.comment, ride_id),
    )
    conn.commit()
    conn.close()
    return {"id": ride_id, "status": payload.status}


@app.post("/api/mpesa/stkpush")
async def mpesa_stk_push(payload: StkPushPayload):
    result = await trigger_stk_push(payload.phone, payload.amount, payload.ride_id)
    conn = get_conn()
    pay_id = f"PAY-{secrets.randbelow(899) + 100}"
    status = "Paid" if result["mode"] == "sandbox_simulated" else "Pending"
    conn.execute(
        """INSERT INTO payments (id, ride_id, customer_name, method, code, amount, status, checkout_request_id, created_at)
           VALUES (?, ?, ?, 'M-Pesa', ?, ?, ?, ?, 'Just now')""",
        (
            pay_id,
            payload.ride_id,
            payload.customer_name,
            result["receipt_code"],
            payload.amount,
            status,
            result["checkout_request_id"],
        ),
    )
    conn.commit()
    conn.close()
    return {"paymentId": pay_id, "status": status, **result}


@app.post("/api/mpesa/callback")
async def mpesa_callback(request: Request):
    """Safaricom Daraja STK Push webhook callback."""
    body = await request.json()
    stk = body.get("Body", {}).get("stkCallback", {})
    checkout_id = stk.get("CheckoutRequestID")
    result_code = stk.get("ResultCode")
    if checkout_id:
        conn = get_conn()
        if result_code == 0:
            items = stk.get("CallbackMetadata", {}).get("Item", [])
            receipt = next((i.get("Value") for i in items if i.get("Name") == "MpesaReceiptNumber"), "MPESA-OK")
            conn.execute(
                "UPDATE payments SET status = 'Paid', code = ? WHERE checkout_request_id = ?",
                (str(receipt), checkout_id),
            )
        else:
            conn.execute("UPDATE payments SET status = 'Failed' WHERE checkout_request_id = ?", (checkout_id,))
        conn.commit()
        conn.close()
    return {"ResultCode": 0, "ResultDesc": "Accepted"}


@app.patch("/api/drivers/{driver_id}/online")
def toggle_driver_online(driver_id: str):
    conn = get_conn()
    row = conn.execute("SELECT online FROM drivers WHERE id = ?", (driver_id,)).fetchone()
    if not row:
        conn.close()
        raise HTTPException(status_code=404, detail="Driver not found")
    new_val = 0 if row["online"] else 1
    conn.execute("UPDATE drivers SET online = ? WHERE id = ?", (new_val, driver_id))
    conn.commit()
    conn.close()
    return {"id": driver_id, "online": bool(new_val)}


@app.patch("/api/drivers/{driver_id}/verify")
def verify_driver(driver_id: str, payload: VerifyDriverPayload):
    conn = get_conn()
    if payload.status == "Approved":
        conn.execute(
            "UPDATE drivers SET status = 'Approved', doc_ntsa = 'Verified', doc_insurance = 'Verified' WHERE id = ?",
            (driver_id,),
        )
    else:
        conn.execute("UPDATE drivers SET status = ? WHERE id = ?", (payload.status, driver_id))
    conn.commit()
    conn.close()
    return {"id": driver_id, "status": payload.status}


@app.patch("/api/customers/{customer_id}/status")
def toggle_customer_status(customer_id: str):
    conn = get_conn()
    row = conn.execute("SELECT status FROM users WHERE id = ?", (customer_id,)).fetchone()
    if not row:
        conn.close()
        raise HTTPException(status_code=404, detail="Customer not found")
    new_status = "Suspended" if row["status"] == "Active" else "Active"
    conn.execute("UPDATE users SET status = ? WHERE id = ?", (new_status, customer_id))
    conn.commit()
    conn.close()
    return {"id": customer_id, "status": new_status}


@app.patch("/api/categories/{cat_id}")
def update_category_fare(cat_id: str, payload: CategoryFarePayload):
    conn = get_conn()
    conn.execute(
        """UPDATE ride_categories
           SET base_fare = COALESCE(?, base_fare),
               per_km = COALESCE(?, per_km),
               min_fare = COALESCE(?, min_fare)
           WHERE id = ?""",
        (payload.base_fare, payload.per_km, payload.min_fare, cat_id),
    )
    conn.commit()
    conn.close()
    return {"id": cat_id, "updated": True}


@app.patch("/api/settings")
def update_settings(payload: SettingsPayload):
    conn = get_conn()
    if payload.commission_rate is not None:
        conn.execute("INSERT OR REPLACE INTO settings (key, value) VALUES ('commission_rate', ?)", (str(payload.commission_rate),))
    if payload.mpesa_paybill is not None:
        conn.execute("INSERT OR REPLACE INTO settings (key, value) VALUES ('mpesa_paybill', ?)", (payload.mpesa_paybill,))
    conn.commit()
    conn.close()
    return {"updated": True}


# ---------- Static Frontend ----------
app.mount("/styles", StaticFiles(directory=ROOT_DIR / "styles"), name="styles")
app.mount("/js", StaticFiles(directory=ROOT_DIR / "js"), name="js")


@app.get("/")
def serve_index():
    return FileResponse(ROOT_DIR / "index.html")
