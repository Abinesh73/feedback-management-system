from fastapi import APIRouter, Depends, HTTPException, File, UploadFile, Form
from sqlalchemy.orm import Session
from app.models import User
from app.schemas import ProfileResponse
from app.database import SessionLocal
import os, shutil, time

router = APIRouter()

# -----------------------------
# DB session dependency
def get_profile_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# -----------------------------
# Create uploads folder if not exists
UPLOAD_DIR = "uploads/"
os.makedirs(UPLOAD_DIR, exist_ok=True)

# -----------------------------
# Get profile by user_id
@router.get("/{user_id}", response_model=ProfileResponse)
def get_profile(user_id: int, db: Session = Depends(get_profile_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user

# -----------------------------
# Update profile (username, phone, avatar)
@router.put("/{user_id}", response_model=ProfileResponse)
def update_profile(
    user_id: int,
    username: str = Form(...),
    phone: str = Form(None),
    avatar: UploadFile = File(None),
    db: Session = Depends(get_profile_db)
):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # Update text fields
    user.username = username
    user.phone = phone

    # Save avatar if uploaded
    if avatar:
        # Generate unique filename to avoid collisions
        filename = f"{user.id}_{int(time.time())}_{avatar.filename}"
        file_path = os.path.join(UPLOAD_DIR, filename)
        with open(file_path, "wb") as f:
            shutil.copyfileobj(avatar.file, f)
        # Save relative path to DB
        user.avatar = f"/uploads/{filename}"

    db.commit()
    db.refresh(user)

    # Return full user info
    return {
        "username": user.username,
        "phone": user.phone,
        "email": user.email,
        "avatar": user.avatar
    }
