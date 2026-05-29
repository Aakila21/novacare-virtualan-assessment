from pydantic import BaseModel
from typing import Optional
from datetime import date


class AppointmentCreate(BaseModel):
    patient_name: str
    age: int
    doctor_name: str
    appointment_date: str
    time_slot: str


class AppointmentUpdate(BaseModel):
    appointment_date: Optional[str] = None
    time_slot: Optional[str] = None


class AppointmentResponse(BaseModel):
    id: str
    user_id: str
    patient_name: str
    age: int
    doctor_name: str
    appointment_date: str
    time_slot: str
    status: str
    cancel_reason: Optional[str] = None
