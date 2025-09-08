from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import Base, engine
from app.routes import auth_routes, feedback_routes, profile_routes
from fastapi.staticfiles import StaticFiles
from app.routes import request_signup_otp  # <-- new
from app.routes import verify_signup_otp  # <-- import

# --- Create tables ---
Base.metadata.create_all(bind=engine)
print("Tables created successfully!")

app = FastAPI(title="Feedback App")

# --- CORS ---
origins = [    "http://localhost:5176",
    "http://localhost:5175",
    "http://127.0.0.1:5176",
    "http://127.0.0.1:5175",
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Include routers ---
app.include_router(auth_routes.router, prefix="/auth", tags=["Auth"])
app.include_router(feedback_routes.router, prefix="/feedback", tags=["Feedback"])
app.include_router(profile_routes.router, prefix="/profile", tags=["Profile"])
app.include_router(request_signup_otp.router, prefix="/auth", tags=["Auth OTP"])
app.include_router(verify_signup_otp.router, prefix="/auth", tags=["Verify OTP"])
# --- Static files for avatar uploads ---
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

@app.get("/")
def root():
    return {"message": "Backend is running successfully ✅"}
