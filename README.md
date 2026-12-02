# AlphaMandi (Team Alpha) — Mandi Price & Net Profit Dashboard

A mobile-first, 2G-friendly Mandi Price Dashboard for small farmers and agri traders.

## Architecture
- **Frontend (`frontend/index.html`)**: Static HTML + Tailwind + Vanilla JS (deployable directly on **GitHub Pages**).
- **Backend (`backend/app.py`)**: Python Flask REST API (runs on **localhost** and **PythonAnywhere**).
- **Database (`Aiven PostgreSQL`)**: Managed PostgreSQL with SSL CA certificate (`ca.pem`, `sslmode=verify-ca`).

## 1. Aiven PostgreSQL + CA Certificate Setup
1. Open your Aiven PostgreSQL service in the Aiven Console.
2. Download **CA Certificate** (`ca.pem`) and place it inside `backend/ca.pem`.
3. Copy `backend/.env.example` to `backend/.env` and paste your Aiven `DATABASE_URL`.
4. Install dependencies & seed the database:
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   python seed_db.py
   ```

## 2. Run on Localhost
```bash
cd backend
python app.py
# API runs at http://127.0.0.1:5000/api/health
```
Open `frontend/index.html` with Live Server (`http://127.0.0.1:5500`).

## 3. Deploy Backend on PythonAnywhere
1. Upload `backend/` (including `ca.pem` and `.env`) to `/home/<username>/alphamandi/backend`.
2. Create a virtualenv on PythonAnywhere and run `pip install -r requirements.txt`.
3. In PythonAnywhere **Web** tab, paste `backend/wsgi_pythonanywhere.py` into the WSGI file (updating `YOUR_PA_USERNAME`).
4. Reload the web app.

## 4. Deploy Frontend on GitHub Pages
1. Push `frontend/index.html` to your GitHub repository (`main` branch or `docs/`).
2. In `index.html`, set `window.ALPHAMANDI_API_URL = "https://<username>.pythonanywhere.com";`.
3. Enable **Settings → Pages → Deploy from branch**.

## Demo Sign-In Credentials
- **Small Farmer**: `farmer@alphamandi.in` / `demo123`
- **Agri Trader**: `trader@alphamandi.in` / `demo123`
