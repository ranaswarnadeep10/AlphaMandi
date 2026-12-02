import os
from flask import Flask, jsonify, request
from flask_cors import CORS
from werkzeug.security import check_password_hash
from dotenv import load_dotenv
from db import get_db_connection

load_dotenv()

app = Flask(__name__)
app.config["SECRET_KEY"] = os.getenv("SECRET_KEY", "alphamandi-dev-secret")

allowed = [o.strip() for o in os.getenv("ALLOWED_ORIGINS", "*").split(",") if o.strip()]
CORS(app, origins=allowed)

@app.get("/api/health")
def health():
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute("SELECT 1 AS ok;")
        cur.close()
        conn.close()
        return jsonify({"status": "ok", "database": "aiven-postgresql-ssl"})
    except Exception as exc:
        return jsonify({"status": "degraded", "error": str(exc)}), 500

@app.post("/api/auth/demo-login")
def demo_login():
    data = request.get_json(silent=True) or {}
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""
    if not email or not password:
        return jsonify({"error": "Email and password are required"}), 400

    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute("SELECT id, name, email, password_hash, role, district FROM users WHERE email = %s;", (email,))
    user = cur.fetchone()
    cur.close()
    conn.close()

    if not user or not check_password_hash(user["password_hash"], password):
        return jsonify({"error": "Invalid credentials"}), 401

    return jsonify({
        "user": {
            "id": user["id"],
            "name": user["name"],
            "email": user["email"],
            "role": user["role"],
            "district": user["district"],
        }
    })

@app.get("/api/mandis")
def list_mandis():
    crop_id = request.args.get("crop_id")
    district = request.args.get("district")
    qty = float(request.args.get("qty", 25))
    rate = float(request.args.get("rate", 2.5))

    conn = get_db_connection()
    cur = conn.cursor()
    query = "SELECT * FROM mandi_prices WHERE 1=1"
    params = []
    if crop_id:
        query += " AND crop_id = %s"
        params.append(crop_id)
    if district and district != "all":
        query += " AND district = %s"
        params.append(district)
    cur.execute(query, params)
    rows = cur.fetchall()
    cur.close()
    conn.close()

    enriched = []
    for r in rows:
        gross = r["modal_price"] * qty
        transport_cost = round(r["distance_km"] * rate * qty)
        enriched.append({
            **dict(r),
            "change_pct": float(r["change_pct"]),
            "gross_revenue": gross,
            "transport_cost": transport_cost,
            "net_profit": gross - transport_cost,
        })
    enriched.sort(key=lambda x: x["net_profit"], reverse=True)
    return jsonify({"mandis": enriched})

@app.get("/api/alerts")
def get_alerts():
    email = request.args.get("email", "farmer@alphamandi.in")
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute("SELECT * FROM price_alerts WHERE user_email = %s ORDER BY created_at DESC;", (email,))
    rows = [dict(r) for r in cur.fetchall()]
    cur.close()
    conn.close()
    return jsonify({"alerts": rows})

@app.post("/api/alerts")
def create_alert():
    data = request.get_json(silent=True) or {}
    email = data.get("email", "farmer@alphamandi.in")
    crop_id = data.get("crop_id")
    mandi_id = data.get("mandi_id")
    target_price = int(data.get("target_price", 0))
    if not crop_id or not mandi_id or target_price <= 0:
        return jsonify({"error": "crop_id, mandi_id and positive target_price are required"}), 400

    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute(
        """
        INSERT INTO price_alerts (user_email, crop_id, mandi_id, target_price)
        VALUES (%s, %s, %s, %s) RETURNING *;
        """,
        (email, crop_id, mandi_id, target_price),
    )
    created = dict(cur.fetchone())
    conn.commit()
    cur.close()
    conn.close()
    return jsonify({"alert": created}), 201

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
