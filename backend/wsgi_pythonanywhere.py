"""
PythonAnywhere WSGI configuration file.
Copy the contents into your PythonAnywhere Web -> WSGI configuration file.
"""
import os
import sys
from dotenv import load_dotenv

PROJECT_HOME = "/home/YOUR_PA_USERNAME/alphamandi/backend"
if PROJECT_HOME not in sys.path:
    sys.path.insert(0, PROJECT_HOME)

load_dotenv(os.path.join(PROJECT_HOME, ".env"))

from app import app as application  # noqa: E402,F401
