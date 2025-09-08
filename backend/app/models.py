from sqlalchemy import Column, Integer, String, Text, ForeignKey, TIMESTAMP, DateTime,Boolean
from app.database import Base
from sqlalchemy.sql import func


class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, nullable=False)
    email = Column(String, unique=True, nullable=False)
    password = Column(String, nullable=False)
    role = Column(String, default="user")  # "user" or "admin"
    phone = Column(String, nullable=True)
    avatar = Column(String, nullable=True)
    otp = Column(String, nullable=True)          # store generated OTP
    otp_expiry = Column(DateTime, nullable=True)
    signup_otp = Column(String, nullable=True)
    signup_otp_expiry = Column(DateTime, nullable=True)
    is_verified = Column(Boolean, default=False)
    
class Feedback(Base):
    __tablename__ = "feedbacks"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    email = Column(String(255), nullable=False)
    message = Column(Text, nullable=False)
    created_at = Column(TIMESTAMP, server_default=func.now())
    likes = Column(Integer, default=0)
    dislikes = Column(Integer, default=0)
