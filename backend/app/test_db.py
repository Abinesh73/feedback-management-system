from sqlalchemy import create_engine

# Use your database URL
DATABASE_URL = "postgresql://feedback_user:abi123@localhost:5432/feedback_db"

try:
    engine = create_engine(DATABASE_URL)
    connection = engine.connect()
    print("✅ Database connection successful!")
    connection.close()
except Exception as e:
    print("❌ Database connection failed:", e)
