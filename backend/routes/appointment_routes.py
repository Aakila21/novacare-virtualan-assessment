from fastapi import APIRouter, Depends
from pydantic import BaseModel
from typing import Optional
from models.appointment_model import AppointmentCreate, AppointmentUpdate
from controllers.appointment_controller import (
    create_appointment,
    get_user_appointments,
    get_all_appointments,
    update_appointment,
    cancel_appointment,
    approve_appointment,
    reject_appointment
)
from utils.helpers import get_current_user, require_admin

router = APIRouter(tags=["Appointments"])


class CancelRequest(BaseModel):
    cancel_reason: str


@router.post("/appointments")
async def book_appointment(
    data: AppointmentCreate,
    current_user: dict = Depends(get_current_user)
):
    return await create_appointment(data, current_user["id"])


@router.get("/appointments")
async def list_appointments(current_user: dict = Depends(get_current_user)):
    if current_user.get("role") == "admin":
        return await get_all_appointments()
    return await get_user_appointments(current_user["id"])


@router.put("/appointments/{appointment_id}")
async def edit_appointment(
    appointment_id: str,
    data: AppointmentUpdate,
    current_user: dict = Depends(get_current_user)
):
    return await update_appointment(appointment_id, data, current_user["id"])


@router.delete("/appointments/{appointment_id}")
async def delete_appointment(
    appointment_id: str,
    body: CancelRequest,
    current_user: dict = Depends(get_current_user)
):
    return await cancel_appointment(appointment_id, body.cancel_reason, current_user["id"])


@router.put("/appointments/{appointment_id}/approve")
async def approve(
    appointment_id: str,
    admin: dict = Depends(require_admin)
):
    return await approve_appointment(appointment_id)


@router.put("/appointments/{appointment_id}/reject")
async def reject(
    appointment_id: str,
    admin: dict = Depends(require_admin)
):
    return await reject_appointment(appointment_id)
