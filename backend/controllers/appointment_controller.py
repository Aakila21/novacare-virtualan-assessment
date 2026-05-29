from fastapi import HTTPException, status
from database.mongo import appointments_collection
from models.appointment_model import AppointmentCreate, AppointmentUpdate
from bson import ObjectId
from datetime import datetime, timedelta


def parse_appointment_datetime(appointment_date: str, time_slot: str) -> datetime:
    time_str = time_slot.split(" - ")[0].strip()
    dt_str = f"{appointment_date} {time_str}"
    try:
        return datetime.strptime(dt_str, "%Y-%m-%d %I:%M %p")
    except ValueError:
        try:
            return datetime.strptime(dt_str, "%Y-%m-%d %H:%M")
        except ValueError:
            return datetime.now() + timedelta(hours=24)


def serialize(doc) -> dict:
    if doc is None:
        return None
    doc["id"] = str(doc["_id"])
    del doc["_id"]
    return doc


async def create_appointment(data: AppointmentCreate, user_id: str):
    appointment = {
        "user_id": user_id,
        "patient_name": data.patient_name,
        "age": data.age,
        "doctor_name": data.doctor_name,
        "appointment_date": data.appointment_date,
        "time_slot": data.time_slot,
        "status": "pending",
        "cancel_reason": None,
        "created_at": datetime.utcnow().isoformat()
    }
    result = await appointments_collection.insert_one(appointment)
    appointment["id"] = str(result.inserted_id)
    del appointment["_id"]
    return appointment


async def get_user_appointments(user_id: str):
    cursor = appointments_collection.find({"user_id": user_id})
    appointments = []
    async for doc in cursor:
        appointments.append(serialize(doc))
    return appointments


async def get_all_appointments():
    cursor = appointments_collection.find({})
    appointments = []
    async for doc in cursor:
        appointments.append(serialize(doc))
    return appointments


async def update_appointment(appointment_id: str, data: AppointmentUpdate, user_id: str):
    appointment = await appointments_collection.find_one({"_id": ObjectId(appointment_id)})
    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")
    if appointment["user_id"] != user_id:
        raise HTTPException(status_code=403, detail="Not authorized")

    appt_dt = parse_appointment_datetime(
        appointment["appointment_date"], appointment["time_slot"]
    )
    if datetime.utcnow() >= appt_dt - timedelta(hours=2):
        raise HTTPException(
            status_code=400,
            detail="Cannot edit appointment within 2 hours of scheduled time"
        )

    update_data = {k: v for k, v in data.dict().items() if v is not None}
    if not update_data:
        raise HTTPException(status_code=400, detail="No fields to update")

    await appointments_collection.update_one(
        {"_id": ObjectId(appointment_id)},
        {"$set": update_data}
    )
    updated = await appointments_collection.find_one({"_id": ObjectId(appointment_id)})
    return serialize(updated)


async def cancel_appointment(appointment_id: str, cancel_reason: str, user_id: str):
    appointment = await appointments_collection.find_one({"_id": ObjectId(appointment_id)})
    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")
    if appointment["user_id"] != user_id:
        raise HTTPException(status_code=403, detail="Not authorized")

    appt_dt = parse_appointment_datetime(
        appointment["appointment_date"], appointment["time_slot"]
    )
    if datetime.utcnow() >= appt_dt - timedelta(hours=2):
        raise HTTPException(
            status_code=400,
            detail="Cannot cancel appointment within 2 hours of scheduled time"
        )

    await appointments_collection.update_one(
        {"_id": ObjectId(appointment_id)},
        {"$set": {"status": "cancelled", "cancel_reason": cancel_reason}}
    )
    return {"message": "Appointment cancelled successfully"}


async def approve_appointment(appointment_id: str):
    appointment = await appointments_collection.find_one({"_id": ObjectId(appointment_id)})
    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")
    await appointments_collection.update_one(
        {"_id": ObjectId(appointment_id)},
        {"$set": {"status": "approved"}}
    )
    updated = await appointments_collection.find_one({"_id": ObjectId(appointment_id)})
    return serialize(updated)


async def reject_appointment(appointment_id: str):
    appointment = await appointments_collection.find_one({"_id": ObjectId(appointment_id)})
    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")
    await appointments_collection.update_one(
        {"_id": ObjectId(appointment_id)},
        {"$set": {"status": "rejected"}}
    )
    updated = await appointments_collection.find_one({"_id": ObjectId(appointment_id)})
    return serialize(updated)
