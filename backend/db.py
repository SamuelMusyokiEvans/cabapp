import os
import sqlite3
from pathlib import Path

if os.getenv("VERCEL"):
    DB_PATH = Path("/tmp/gocab.db")
else:
    DB_PATH = Path(__file__).resolve().parent.parent / "gocab.db"


def get_conn() -> sqlite3.Connection:
    """Return a SQLite connection with row_factory enabled."""
    conn = sqlite3.connect(DB_PATH, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    """Create tables and seed initial Kenyan MVP data if empty."""
    conn = get_conn()
    cur = conn.cursor()

    cur.executescript(
        """
        CREATE TABLE IF NOT EXISTS users (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            phone TEXT UNIQUE NOT NULL,
            email TEXT,
            city TEXT DEFAULT 'Mwingi',
            role TEXT DEFAULT 'customer', -- customer | driver | both
            rating REAL DEFAULT 4.9,
            trips INTEGER DEFAULT 0,
            status TEXT DEFAULT 'Active',
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS drivers (
            id TEXT PRIMARY KEY,
            user_id TEXT,
            name TEXT NOT NULL,
            phone TEXT UNIQUE NOT NULL,
            city TEXT DEFAULT 'Mwingi',
            vehicle TEXT NOT NULL,
            plate TEXT NOT NULL,
            category TEXT DEFAULT 'GoCab Standard',
            rating REAL DEFAULT 4.9,
            trips INTEGER DEFAULT 0,
            earnings INTEGER DEFAULT 0,
            status TEXT DEFAULT 'Pending', -- Pending | Approved | Rejected
            online INTEGER DEFAULT 0,
            doc_national_id TEXT DEFAULT 'Pending',
            doc_license TEXT DEFAULT 'Pending',
            doc_ntsa TEXT DEFAULT 'Pending',
            doc_insurance TEXT DEFAULT 'Pending'
        );

        CREATE TABLE IF NOT EXISTS ride_categories (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            eta TEXT NOT NULL,
            seats TEXT NOT NULL,
            base_fare INTEGER NOT NULL,
            per_km INTEGER NOT NULL,
            min_fare INTEGER NOT NULL,
            multiplier REAL NOT NULL,
            description TEXT
        );

        CREATE TABLE IF NOT EXISTS rides (
            id TEXT PRIMARY KEY,
            customer_id TEXT,
            customer_name TEXT NOT NULL,
            driver_id TEXT,
            driver_name TEXT,
            pickup TEXT NOT NULL,
            destination TEXT NOT NULL,
            category TEXT NOT NULL,
            fare INTEGER NOT NULL,
            payment_method TEXT DEFAULT 'M-Pesa',
            status TEXT DEFAULT 'Requested', -- Requested | Accepted | In Progress | Completed | Cancelled
            rating INTEGER,
            comment TEXT,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS payments (
            id TEXT PRIMARY KEY,
            ride_id TEXT NOT NULL,
            customer_name TEXT NOT NULL,
            method TEXT NOT NULL,
            code TEXT NOT NULL,
            amount INTEGER NOT NULL,
            status TEXT DEFAULT 'Pending', -- Pending | Paid | Failed
            checkout_request_id TEXT,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS settings (
            key TEXT PRIMARY KEY,
            value TEXT NOT NULL
        );
        """
    )

    # Seed only if empty
    if cur.execute("SELECT COUNT(*) FROM ride_categories").fetchone()[0] == 0:
        cur.executemany(
            "INSERT INTO ride_categories VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
            [
                ("boda", "GoCab Boda", "2 min away", "1 passenger", 80, 35, 120, 0.55, "Fast motorbike rides"),
                ("standard", "GoCab Standard", "4 min away", "4 passengers", 150, 60, 250, 1.0, "Everyday affordable sedans"),
                ("comfort", "GoCab Comfort", "6 min away", "4 passengers", 220, 80, 350, 1.35, "Newer cars with extra legroom"),
                ("xl", "GoCab XL", "7 min away", "6 passengers", 300, 105, 500, 1.75, "Spacious SUVs & vans for groups"),
            ],
        )

    if cur.execute("SELECT COUNT(*) FROM users").fetchone()[0] == 0:
        cur.executemany(
            "INSERT INTO users (id, name, phone, email, city, role, rating, trips, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
            [
                ("CUS-101", "Faith Mutua", "+254 712 345 678", "faith.mutua@gmail.com", "Mwingi", "both", 4.9, 18, "Active"),
                ("CUS-102", "Brian Ochieng", "+254 722 891 044", "brian.ochieng@yahoo.com", "Nairobi", "customer", 4.8, 34, "Active"),
                ("CUS-103", "Wanjiku Muthoni", "+254 701 442 910", "wanjiku.m@outlook.com", "Nairobi", "customer", 4.7, 9, "Active"),
                ("CUS-104", "Hassan Abdalla", "+254 733 512 800", "hassan.a@gmail.com", "Mombasa", "customer", 4.5, 4, "Suspended"),
            ],
        )

    if cur.execute("SELECT COUNT(*) FROM drivers").fetchone()[0] == 0:
        cur.executemany(
            """INSERT INTO drivers
               (id, user_id, name, phone, city, vehicle, plate, category, rating, trips, earnings, status, online, doc_national_id, doc_license, doc_ntsa, doc_insurance)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
            [
                ("DRV-201", "CUS-101", "Kamau Njoroge", "+254 720 654 321", "Mwingi", "Toyota Axio (White)", "KDM 482Q", "GoCab Standard", 4.92, 312, 148500, "Approved", 1, "Verified", "Verified", "Verified", "Verified"),
                ("DRV-202", None, "Dennis Kiprop", "+254 715 998 112", "Nairobi", "Mazda Demio (Silver)", "KDL 915M", "GoCab Standard", 4.85, 194, 92400, "Approved", 1, "Verified", "Verified", "Verified", "Verified"),
                ("DRV-203", None, "Peter Musyoka", "+254 790 223 441", "Mwingi", "Boxer BM 150 (Red)", "KMFT 318P", "GoCab Boda", 4.78, 87, 31200, "Pending", 0, "Verified", "Verified", "Pending", "Verified"),
                ("DRV-204", None, "Mercy Chebet", "+254 741 607 889", "Nairobi", "Toyota Vanguard (Pearl)", "KDJ 204W", "GoCab XL", 4.96, 140, 118900, "Pending", 0, "Verified", "Verified", "Pending", "Pending"),
            ],
        )

    if cur.execute("SELECT COUNT(*) FROM rides").fetchone()[0] == 0:
        cur.executemany(
            """INSERT INTO rides (id, customer_id, customer_name, driver_id, driver_name, pickup, destination, category, fare, payment_method, status, rating, created_at)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
            [
                ("GC-8941", "CUS-101", "Faith Mutua", "DRV-201", "Kamau Njoroge", "Mwingi CBD", "Mwingi Town Stage", "GoCab Standard", 450, "M-Pesa", "Completed", 5, "Today, 2:15 PM"),
                ("GC-8940", "CUS-102", "Brian Ochieng", "DRV-202", "Dennis Kiprop", "Kenyatta Avenue, CBD", "Sarit Centre, Westlands", "GoCab Standard", 550, "M-Pesa", "In Progress", None, "Today, 5:42 PM"),
                ("GC-8939", "CUS-103", "Wanjiku Muthoni", "DRV-201", "Kamau Njoroge", "Waita Market", "Mwingi Level 4 Hospital", "GoCab Standard", 380, "Cash", "Completed", 5, "Yesterday, 11:20 AM"),
                ("GC-8938", "CUS-101", "Faith Mutua", "DRV-203", "Peter Musyoka", "Mwingi CBD", "Waita Market", "GoCab Boda", 180, "Cash", "Cancelled", None, "24 Dec, 4:05 PM"),
            ],
        )

    if cur.execute("SELECT COUNT(*) FROM payments").fetchone()[0] == 0:
        cur.executemany(
            "INSERT INTO payments (id, ride_id, customer_name, method, code, amount, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
            [
                ("PAY-501", "GC-8941", "Faith Mutua", "M-Pesa", "UBK49X2M1P", 450, "Paid", "Today, 2:29 PM"),
                ("PAY-502", "GC-8940", "Brian Ochieng", "M-Pesa", "UBK51Q9L8T", 550, "Pending", "Today, 5:45 PM"),
                ("PAY-503", "GC-8939", "Wanjiku Muthoni", "Cash", "CASH-8939", 380, "Paid", "Yesterday, 11:42 AM"),
            ],
        )

    if cur.execute("SELECT COUNT(*) FROM settings").fetchone()[0] == 0:
        cur.executemany(
            "INSERT INTO settings (key, value) VALUES (?, ?)",
            [
                ("commission_rate", "15"),
                ("mpesa_paybill", "522533"),
            ],
        )

    conn.commit()
    conn.close()
