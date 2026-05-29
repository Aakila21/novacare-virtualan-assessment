import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.auth_routes import router as auth_router
from routes.appointment_routes import router as appointment_router
from database.mongo import users_collection
from services.auth_service import hash_password
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="NovaCare API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(appointment_router)

@app.on_event("startup")
async def create_admin():
    admin_email = os.getenv("ADMIN_EMAIL", "admin@novacare.com")
    admin_password = os.getenv("ADMIN_PASSWORD", "Admin@123")
    existing = await users_collection.find_one({"email": admin_email})
    if not existing:
        hashed = hash_password(admin_password)
        await users_collection.insert_one({
            "name": "Admin",
            "email": admin_email,
            "password": hashed,
            "role": "admin"
        })
        print(f"✅ Admin account created: {admin_email}")
    else:
        print(f"✅ Admin already exists: {admin_email}")

@app.get("/")
async def root():
    return {"message": "NovaCare API is running"}