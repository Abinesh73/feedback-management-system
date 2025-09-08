from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import redis
from pydantic import BaseModel
from app.database import SessionLocal

router = APIRouter()

# Dependency to get DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# ✅ Redis connection
r = redis.Redis(host="localhost", port=6379, db=0, decode_responses=True)

class VerifySignupOtp(BaseModel):
    email: str
    otp: str

@router.post("/verify-signup-otp")
def verify_signup_otp(data: VerifySignupOtp, db: Session = Depends(get_db)):
    # 1️⃣ Fetch OTP from Redis
    stored_otp = r.get(f"signup_otp:{data.email}")

    if not stored_otp:
        raise HTTPException(status_code=400, detail="OTP expired or not found")

    if stored_otp != data.otp:
        raise HTTPException(status_code=400, detail="Invalid OTP")

    # ✅ OTP is correct → delete from Redis
    r.delete(f"signup_otp:{data.email}")

    return {"message": "Email verified successfully ✅"}
