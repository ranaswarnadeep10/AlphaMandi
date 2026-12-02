import os
from werkzeug.security import generate_password_hash
from db import get_db_connection

def run_seed():
    conn = get_db_connection()
    cur = conn.cursor()

    schema_path = os.path.join(os.path.dirname(__file__), "schema.sql")
    with open(schema_path, "r", encoding="utf-8") as f:
        cur.execute(f.read())

    # Demo Users (like College Management System demo signin)
    demo_users = [
        ("Ramesh Mondal", "farmer@alphamandi.in", generate_password_hash("demo123"), "farmer", "Nadia"),
        ("Anirban Sen", "trader@alphamandi.in", generate_password_hash("demo123"), "trader", "Hooghly"),
    ]
    for name, email, pw, role, dist in demo_users:
        cur.execute(
            """
            INSERT INTO users (name, email, password_hash, role, district)
            VALUES (%s, %s, %s, %s, %s)
            ON CONFLICT (email) DO NOTHING;
            """,
            (name, email, pw, role, dist),
        )

    crops = [
        ("paddy", "🌾", "Paddy (Dhan)", "ধান", "धान", "MSP 2026-27", 2441),
        ("potato", "🥔", "Potato (Aloo)", "আলু", "आलू", "WB State Avg", 999),
        ("onion", "🧅", "Onion (Pyaz)", "পেঁয়াজ", "प्याज", "WB State Avg", 4967),
        ("mustard", "🌼", "Mustard (Sorshe)", "সরষে", "सरसों", "Rabi MSP", 6613),
        ("tomato", "🍅", "Tomato", "টমেটো", "टमाटर", "India Avg", 3120),
        ("wheat", "🌿", "Wheat (Gehu)", "গম", "गेहूं", "Rabi MSP", 2610),
    ]
    for c in crops:
        cur.execute(
            """
            INSERT INTO crops (id, icon, name_en, name_bn, name_hi, benchmark_label, benchmark_price)
            VALUES (%s, %s, %s, %s, %s, %s, %s)
            ON CONFLICT (id) DO UPDATE SET modal_price = EXCLUDED.benchmark_price
            """ if False else """
            INSERT INTO crops (id, icon, name_en, name_bn, name_hi, benchmark_label, benchmark_price)
            VALUES (%s, %s, %s, %s, %s, %s, %s)
            ON CONFLICT (id) DO UPDATE SET benchmark_price = EXCLUDED.benchmark_price;
            """,
            c,
        )

    mandis = [
        ("p1", "paddy", "Kandi APMC", "Murshidabad", "IR-36", 2450, 2500, 2550, 1.3, 68),
        ("p2", "paddy", "Burdwan APMC", "Purba Bardhaman", "Swarna", 2460, 2490, 2530, 1.5, 52),
        ("p3", "paddy", "Bethuadahari APMC", "Nadia", "Common", 2430, 2475, 2510, 1.1, 28),
        ("p4", "paddy", "Chakdah APMC", "Nadia", "Minikit", 2420, 2465, 2500, 0.8, 18),
        ("p5", "paddy", "Ghatal APMC", "Paschim Medinipur", "Co. 72", 2445, 2450, 2460, 0.6, 95),
        ("po1", "potato", "Chakdah APMC", "Nadia", "Jyoti", 1080, 1130, 1180, 2.4, 18),
        ("po2", "potato", "Champadanga APMC", "Hooghly", "Kufri Jyoti", 980, 1040, 1090, 1.8, 44),
        ("po3", "potato", "Bethuadahari APMC", "Nadia", "Desi", 940, 980, 1020, -1.2, 28),
        ("po4", "potato", "Pandua APMC", "Hooghly", "Jyoti", 900, 930, 950, -0.8, 36),
        ("po5", "potato", "Jiaganj APMC", "Murshidabad", "Pukhraj", 520, 550, 580, -3.5, 82),
        ("o1", "onion", "Habra APMC", "North 24 Parganas", "Nasik", 5300, 5500, 5700, 3.2, 34),
        ("o2", "onion", "Bara Bazar Posta APMC", "Kolkata", "Red", 4600, 4800, 5100, 1.5, 56),
        ("m1", "mustard", "Rampurhat APMC", "Birbhum", "Yellow", 8200, 8550, 8900, 4.1, 118),
        ("m2", "mustard", "Nadia APMC", "Nadia", "Sarso", 8000, 8400, 8600, 2.8, 22),
        ("t1", "tomato", "Bara Bazar Posta APMC", "Kolkata", "Hybrid", 3100, 3400, 3650, 3.5, 56),
        ("t2", "tomato", "Kalyani APMC", "Nadia", "Desi", 3050, 3280, 3500, 2.9, 12),
        ("w1", "wheat", "Burdwan APMC", "Purba Bardhaman", "Sonalika", 2580, 2640, 2710, 0.9, 52),
    ]
    for m in mandis:
        cur.execute(
            """
            INSERT INTO mandi_prices (id, crop_id, mandi_name, district, variety, min_price, modal_price, max_price, change_pct, distance_km)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
            ON CONFLICT (id) DO UPDATE SET
                min_price = EXCLUDED.min_price,
                modal_price = EXCLUDED.modal_price,
                max_price = EXCLUDED.max_price,
                change_pct = EXCLUDED.change_pct;
            """,
            m,
        )

    conn.commit()
    cur.close()
    conn.close()
    print("AlphaMandi database seeded successfully on Aiven PostgreSQL!")

if __name__ == "__main__":
    run_seed()
