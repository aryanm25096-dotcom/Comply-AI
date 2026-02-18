from fastapi import APIRouter, Depends, Body
from services.auth_service import AuthService, get_current_user, require_admin, AuthenticatedUser

router = APIRouter(prefix="/auth", tags=["Auth"])
auth_service = AuthService()

@router.post("/verify")
async def verify_token(id_token: str = Body(..., embed=True)):
    user = auth_service.verify_token(id_token)
    return {"success": True, "user": user}

@router.get("/me")
async def get_me(user: AuthenticatedUser = Depends(get_current_user)):
    return user

@router.get("/users")
async def list_users(user: AuthenticatedUser = Depends(require_admin)):
    # This would typically fetch from DB
    return {"users": ["demo list pending implementation"]}

@router.patch("/users/role")
async def update_user_role(
    uid: str = Body(...), 
    role: str = Body(...),
    admin: AuthenticatedUser = Depends(require_admin)
):
    # This would update DB
    return {"success": True, "message": f"Updated {uid} to {role}"}
