from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from pydantic import BaseModel, EmailStr, validator
from typing import Optional
import re
from database import SessionLocal, Booking

app = FastAPI(title="LUXE Travel Portal API")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Dependency to get DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# Pydantic models for validation
class BookingRequest(BaseModel):
    name: str
    email: EmailStr
    service_type: str
    final_price: float  # Should be in USD
    currency: str = 'USD'
    phone: Optional[str] = None
    companions: int = 0

    @validator("phone")
    def validate_phone(cls, v):
        if v:
            # Remove all non-digit characters
            digits_only = re.sub(r"\D", "", v)
            if len(digits_only) < 10:
                raise ValueError("Phone number must contain at least 10 digits")
        return v

    @validator("name")
    def validate_name(cls, v):
        if len(v.strip()) < 2:
            raise ValueError("Name must be at least 2 characters")
        return v.strip()


class BookingResponse(BaseModel):
    id: int
    name: str
    email: str
    service_type: str
    final_price: float
    currency: str
    phone: Optional[str]
    companions: int

    class Config:
        orm_mode = True


@app.get("/")
def read_root():
    return {"message": "LUXE Travel Portal API", "status": "operational"}


@app.post("/api/book", response_model=BookingResponse)
def create_booking(booking: BookingRequest, db: Session = Depends(get_db)):
    try:
        db_booking = Booking(
            name=booking.name,
            email=booking.email,
            service_type=booking.service_type,
            final_price=booking.final_price,
            currency=booking.currency,
            phone=booking.phone,
            companions=booking.companions,
        )
        db.add(db_booking)
        db.commit()
        db.refresh(db_booking)
        return db_booking
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=str(e))


@app.get("/api/bookings")
def get_bookings(db: Session = Depends(get_db)):
    bookings = db.query(Booking).all()
    return bookings

