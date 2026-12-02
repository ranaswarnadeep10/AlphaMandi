import os
import psycopg2
from psycopg2.extras import RealDictCursor
from dotenv import load_dotenv

load_dotenv()

def get_db_connection():
    """
    Connects to Aiven PostgreSQL using the CA certificate (sslmode=verify-ca).
    Falls back cleanly if AIVEN_CA_CERT_PATH is set relative to backend/.
    """
    db_url = os.getenv("DATABASE_URL")
    if not db_url:
        raise RuntimeError("DATABASE_URL is not set in environment variables.")

    ca_path = os.getenv("AIVEN_CA_CERT_PATH", os.path.join(os.path.dirname(__file__), "ca.pem"))
    if not os.path.exists(ca_path):
        raise FileNotFoundError(
            f"Aiven CA certificate not found at '{ca_path}'. "
            "Download ca.pem from Aiven Console and place it in backend/."
        )

    return psycopg2.connect(
        dsn=db_url,
        sslmode="verify-ca",
        sslrootcert=ca_path,
        cursor_factory=RealDictCursor,
    )
