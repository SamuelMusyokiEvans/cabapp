import base64
import os
import secrets
from datetime import datetime
import httpx


def normalize_kenyan_phone(phone: str) -> str:
    """Convert 07xx / +2547xx / 2547xx into 2547xxxxxxxx format for Daraja."""
    digits = "".join(ch for ch in phone if ch.isdigit())
    if digits.startswith("0") and len(digits) == 10:
        return "254" + digits[1:]
    if digits.startswith("254") and len(digits) == 12:
        return digits
    if len(digits) == 9:
        return "254" + digits
    return digits


async def trigger_stk_push(phone: str, amount: int, ride_id: str) -> dict:
    """
    Trigger Safaricom Daraja STK Push if credentials are configured in env,
    otherwise return a realistic Sandbox simulation response.
    """
    consumer_key = os.getenv("MPESA_CONSUMER_KEY", "").strip()
    consumer_secret = os.getenv("MPESA_CONSUMER_SECRET", "").strip()
    shortcode = os.getenv("MPESA_SHORTCODE", "174379").strip()
    passkey = os.getenv("MPESA_PASSKEY", "").strip()
    callback_url = os.getenv("MPESA_CALLBACK_URL", "https://example.com/api/mpesa/callback").strip()
    env = os.getenv("MPESA_ENV", "sandbox").lower()

    msisdn = normalize_kenyan_phone(phone)

    if not (consumer_key and consumer_secret and passkey):
        # Clean simulation mode when Daraja keys are not yet set
        sim_code = "UBK" + secrets.token_hex(3).upper() + "M"
        return {
            "mode": "sandbox_simulated",
            "checkout_request_id": f"ws_CO_{secrets.token_hex(6)}",
            "receipt_code": sim_code,
            "phone": msisdn,
            "amount": amount,
            "message": f"STK Push simulated for +{msisdn} (KSh {amount}). Add Daraja keys in .env for live Safaricom prompt.",
        }

    base_url = "https://api.safaricom.co.ke" if env == "production" else "https://sandbox.safaricom.co.ke"
    timestamp = datetime.now().strftime("%Y%m%d%H%M%S")
    password = base64.b64encode(f"{shortcode}{passkey}{timestamp}".encode()).decode()

    async with httpx.AsyncClient(timeout=20.0) as client:
        auth_resp = await client.get(
            f"{base_url}/oauth/v1/generate?grant_type=client_credentials",
            auth=(consumer_key, consumer_secret),
        )
        auth_resp.raise_for_status()
        access_token = auth_resp.json()["access_token"]

        payload = {
            "BusinessShortCode": shortcode,
            "Password": password,
            "Timestamp": timestamp,
            "TransactionType": "CustomerPayBillOnline",
            "Amount": int(amount),
            "PartyA": msisdn,
            "PartyB": shortcode,
            "PhoneNumber": msisdn,
            "CallBackURL": callback_url,
            "AccountReference": ride_id,
            "TransactionDesc": f"GoCab Ride {ride_id}",
        }
        stk_resp = await client.post(
            f"{base_url}/mpesa/stkpush/v1/processrequest",
            json=payload,
            headers={"Authorization": f"Bearer {access_token}"},
        )
        stk_resp.raise_for_status()
        data = stk_resp.json()
        return {
            "mode": env,
            "checkout_request_id": data.get("CheckoutRequestID", ""),
            "receipt_code": "PENDING",
            "phone": msisdn,
            "amount": amount,
            "message": data.get("CustomerMessage", "STK Push sent to customer phone."),
        }
