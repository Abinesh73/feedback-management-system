from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
import random
import redis
from pydantic import BaseModel
from app.database import SessionLocal
from app.models import User
from app.Utils.email_utils import send_email

router = APIRouter()

# Dependency to get DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# ✅ Redis connection (make sure Redis is running)
r = redis.Redis(host="localhost", port=6379, db=0, decode_responses=True)

# --- Request Signup OTP ---
class RequestSignupOtp(BaseModel):
    email: str

@router.post("/request-signup-otp")
def request_signup_otp(data: RequestSignupOtp, db: Session = Depends(get_db)):
    # 1️⃣ Check if email already exists in DB
    if db.query(User).filter(User.email == data.email).first():
        raise HTTPException(status_code=400, detail="Email already registered")

    # 2️⃣ Generate OTP
    otp = str(random.randint(100000, 999999))
    expiry_minutes = 10

    # 3️⃣ Store OTP in Redis (email → otp)
    r.setex(f"signup_otp:{data.email}", timedelta(minutes=expiry_minutes), otp)

    # 4️⃣ Send OTP via email
    try:
        send_email(data.email, f"Your signup OTP is: {otp}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to send email: {str(e)}")

    return {"message": "OTP sent to your email", "email": data.email}
