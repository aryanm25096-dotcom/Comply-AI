from datetime import datetime
from typing import Optional, List
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from firebase_admin import auth as firebase_auth
from core.firebase import get_db
from models.violation import BaseModel

class AuthenticatedUser(BaseModel):
    uid: str
    email: Optional[str] = None
    display_name: Optional[str] = None
    role: str = "viewer"
    photo_url: Optional[str] = None

    def can(self, permission: str) -> bool:
        permissions = {
            "admin": ["can_resolve", "can_escalate", "can_view_analytics", "can_manage_users"],
            "officer": ["can_resolve", "can_escalate", "can_view_analytics"],
            "viewer": ["can_view_analytics"]
        }
        return permission in permissions.get(self.role, [])

class AuthService:
    def verify_token(self, id_token: str) -> AuthenticatedUser:
        try:
            decoded_token = firebase_auth.verify_id_token(id_token)
            uid = decoded_token['uid']
            email = decoded_token.get('email')
            
            # Fetch role from DB or default logic
            role = self._get_user_role(uid, email)
            
            user = AuthenticatedUser(
                uid=uid,
                email=email,
                display_name=decoded_token.get('name'),
                photo_url=decoded_token.get('picture'),
                role=role
            )
            return user
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail=f"Invalid authentication credentials: {e}",
                headers={"WWW-Authenticate": "Bearer"},
            )

    def _get_user_role(self, uid: str, email: str) -> str:
        # Simple default logic: @metrobank.com is admin for demo
        # In real app, fetch from 'users' collection
        if email and email.endswith("@metrobank.com"):
            return "admin"
        return "viewer"

auth_service = AuthService()
security = HTTPBearer()

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)) -> AuthenticatedUser:
    token = credentials.credentials
    return auth_service.verify_token(token)

async def require_admin(user: AuthenticatedUser = Depends(get_current_user)):
    if user.role != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    return user

async def require_officer(user: AuthenticatedUser = Depends(get_current_user)):
    if user.role not in ["admin", "officer"]:
        raise HTTPException(status_code=403, detail="Officer access required")
    return user
