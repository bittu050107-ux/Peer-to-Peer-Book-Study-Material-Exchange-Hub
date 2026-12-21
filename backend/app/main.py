
from contextlib import asynccontextmanager

from fastapi import FastAPI
from app.infrastructure.database import engine, Base


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Verify database connection on startup
    async with engine.connect() as connection:
        print("NeonDB Connected Successfully!")

    yield

    # Close database connection on shutdown
    await engine.dispose()


app = FastAPI(
    title="Peer-to-Peer Book & Study Material Exchange Hub",
    description="A platform for exchanging books and study materials.",
    version="1.0.0",
    lifespan=lifespan
)


@app.get("/")
async def home():
    return {
        "message": "Peer-to-Peer Book & Study Material Exchange Hub API is running!"
    }


@app.get("/health")
async def health():
    return {
        "status": "healthy",
        "database": "connected"
    }
