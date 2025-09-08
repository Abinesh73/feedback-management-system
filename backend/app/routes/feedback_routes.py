from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.models import Feedback
from app.schemas import FeedbackCreate, FeedbackUpdate

router = APIRouter()

# DB dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# ---------------- Create feedback ----------------
@router.post("/")
def create_feedback(feedback: FeedbackCreate, db: Session = Depends(get_db)):
    new_feedback = Feedback(
        name=feedback.name,
        email=feedback.email,
        message=feedback.message
    )
    db.add(new_feedback)
    db.commit()
    db.refresh(new_feedback)
    return {"message": "Feedback submitted successfully!"}

# ---------------- Get all feedbacks ----------------
@router.get("/")
def get_feedbacks(db: Session = Depends(get_db)):
    feedbacks = db.query(Feedback).order_by(Feedback.id.desc()).all()
    return feedbacks

# ---------------- Update feedback ----------------
@router.put("/{id}")
def update_feedback(id: int, update: FeedbackUpdate, db: Session = Depends(get_db)):
    fb = db.query(Feedback).filter(Feedback.id == id).first()
    if not fb:
        raise HTTPException(status_code=404, detail="Feedback not found")
    fb.message = update.message
    db.commit()
    db.refresh(fb)
    return {"message": "Feedback updated successfully", "feedback": fb}

# ---------------- Delete feedback ----------------
@router.delete("/{id}")
def delete_feedback(id: int, db: Session = Depends(get_db)):
    fb = db.query(Feedback).filter(Feedback.id == id).first()
    if not fb:
        raise HTTPException(status_code=404, detail="Feedback not found")
    db.delete(fb)
    db.commit()
    return {"message": "Feedback deleted successfully"}

# ---------------- Like feedback ----------------
@router.post("/{id}/like")
def like_feedback(id: int, db: Session = Depends(get_db)):
    fb = db.query(Feedback).filter(Feedback.id == id).first()
    if not fb:
        raise HTTPException(status_code=404, detail="Feedback not found")
    fb.likes = fb.likes + 1 if fb.likes else 1
    db.commit()
    db.refresh(fb)
    return {"message": "Liked successfully", "likes": fb.likes}

# ---------------- Dislike feedback ----------------
@router.post("/{id}/dislike")
def dislike_feedback(id: int, db: Session = Depends(get_db)):
    fb = db.query(Feedback).filter(Feedback.id == id).first()
    if not fb:
        raise HTTPException(status_code=404, detail="Feedback not found")
    fb.dislikes = fb.dislikes + 1 if fb.dislikes else 1
    db.commit()
    db.refresh(fb)
    return {"message": "Disliked successfully", "dislikes": fb.dislikes}
