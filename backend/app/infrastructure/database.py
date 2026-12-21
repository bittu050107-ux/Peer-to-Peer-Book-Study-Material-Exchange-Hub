
import os
from dotenv import load_dotenv
from sqlalchemy import text
from sqlalchemy.engine import make_url
from sqlalchemy.ext.asyncio import (
    create_async_engine,
    AsyncSession,
    async_sessionmaker
)
from sqlalchemy.orm import DeclarativeBase

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")

if not DATABASE_URL:
    raise ValueError("DATABASE_URL is missing in .env file")

# Configure Neon PostgreSQL for async SQLAlchemy
url = make_url(DATABASE_URL).set(
    drivername="postgresql+asyncpg"
).difference_update_query(["sslmode", "channel_binding"])

engine = create_async_engine(
    url,
    connect_args={"ssl": "require"},
    pool_pre_ping=True,
    echo=True
)

AsyncSessionLocal = async_sessionmaker(
    bind=engine,
    class_=AsyncSession,
    expire_on_commit=False
)

class Base(DeclarativeBase):
    pass

async def get_db():
    async with AsyncSessionLocal() as session:
        yield session

async def test_db_connection():
    async with engine.connect() as connection:
        await connection.execute(text("SELECT 1"))
        return True
