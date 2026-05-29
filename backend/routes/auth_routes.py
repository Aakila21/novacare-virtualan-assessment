from fastapi import APIRouter
from models.user_model import UserRegister, UserLogin
from controllers.auth_controller import register_user, login_user

router = APIRouter(tags=["Auth"])


@router.post("/register")
async def register(user_data: UserRegister):
    return await register_user(user_data)


@router.post("/login")
async def login(user_data: UserLogin):
    return await login_user(user_data)
