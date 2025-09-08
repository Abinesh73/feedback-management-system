from pydantic import BaseModel
from typing import Optional
class UserCreate(BaseModel):
    username: str
    email: str
    password: str
    phone: Optional[str] = None       # Optional phone
    avatar: Optional[str] = None 

class UserLogin(BaseModel):
    email: str
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str
    user_id: int
    username: str
    email: str
    phone: Optional[str] = None
    avatar: Optional[str] = None

class FeedbackCreate(BaseModel):
    name: str
    email: str
    message: str
class ProfileUpdate(BaseModel):
    username: str
    phone: str | None = None
    avatar: str | None = None

class ProfileResponse(BaseModel):
    username: str
    email: str
    phone: str | None = None
    avatar: str | None = None

    class Config:
        orm_mode = True
class RequestReset(BaseModel):
    email: str

class ResetPassword(BaseModel):
    email: str
    otp: str
    new_password: str
    
class FeedbackUpdate(BaseModel):
    message: str