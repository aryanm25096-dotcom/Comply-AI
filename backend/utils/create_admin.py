import sys
import os
import firebase_admin
from firebase_admin import auth, credentials

# Add project root to path
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))
from core.config import settings

def create_admin_user():
    # Initialize Firebase if not already
    try:
        if not firebase_admin._apps:
            if os.path.exists(settings.firebase_service_account_key):
                cred = credentials.Certificate(settings.firebase_service_account_key)
                firebase_admin.initialize_app(cred)
                print(f"Initialized with {settings.firebase_service_account_key}")
            else:
                print("No serviceAccountKey.json found. Cannot create user.")
                return
    except Exception as e:
        print(f"Init error: {e}")
        return

    email = "admin@metrobank.com"
    password = "password" # Matching the hint in Login.jsx

    try:
        user = auth.get_user_by_email(email)
        print(f"User {email} already exists. UID: {user.uid}")
        # Build prompt: Do you want to reset password?
        # For automation, let's just update usage
        auth.update_user(user.uid, password=password)
        print(f"Password reset to '{password}' for {email}")

    except auth.UserNotFoundError:
        print(f"Creating new user {email}...")
        user = auth.create_user(
            email=email,
            email_verified=True,
            password=password,
            display_name="Admin Officer",
            disabled=False
        )
        print(f"Successfully created user: {user.uid}")
        print(f"Credentials: {email} / {password}")

    except Exception as e:
        print(f"Error managing user: {e}")

if __name__ == "__main__":
    create_admin_user()
