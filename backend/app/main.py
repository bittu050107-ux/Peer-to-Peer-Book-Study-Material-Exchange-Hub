
import os
from contextlib import asynccontextmanager

from fastapi import FastAPI
from app.infrastructure.database import engine, Base
from app.api.v1.endpoints import auth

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

from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        origin.strip()
        for origin in os.getenv(
            "FRONTEND_ORIGINS",
            "http://localhost:5173,http://127.0.0.1:5173"
        ).split(",")
        if origin.strip()
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(
    auth.router,
    prefix="/api/v1/auth",
    tags=["Authentication"]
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
