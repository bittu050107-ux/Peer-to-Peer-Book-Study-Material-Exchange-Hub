import os
from datetime import datetime, timedelta, timezone

import jwt
from pwdlib import PasswordHash
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.user import User

password_hash = PasswordHash.recommended()


async def register_user(
    db: AsyncSession,
    name: str,
    email: str,
    password: str
):
    email = email.strip().lower()

    # Check existing user
    result = await db.execute(
        select(User).where(User.email == email)
    )

    existing_user = result.scalar_one_or_none()

    if existing_user:
        raise ValueError("Email already registered")

    # Hash password
    hashed_password = password_hash.hash(password)

    # Create user
    new_user = User(
        name=name,
        email=email,
        password_hash=hashed_password
    )

    db.add(new_user)
    await db.commit()
    await db.refresh(new_user)

    # Generate JWT
    secret_key = os.getenv("JWT_SECRET_KEY")

    if not secret_key:
        raise RuntimeError("JWT_SECRET_KEY is missing")

    token = jwt.encode(
        {
            "sub": str(new_user.id),
            "exp": datetime.now(timezone.utc) + timedelta(hours=24)
        },
        secret_key,
        algorithm="HS256"
    )

    return {
        "message": "Registration successful",
        "access_token": token,
        "token_type": "bearer"
    }



async def login_user(
    db: AsyncSession,
    email: str,
    password: str
):
    email = email.strip().lower()

    result = await db.execute(
        select(User).where(User.email == email)
    )

    user = result.scalar_one_or_none()

    if not user:
        raise ValueError("Invalid email or password")

    if not password_hash.verify(password, user.password_hash):
        raise ValueError("Invalid email or password")

    secret_key = os.getenv("JWT_SECRET_KEY")

    if not secret_key:
        raise RuntimeError("JWT_SECRET_KEY is missing")

    token = jwt.encode(
        {
            "sub": str(user.id),
            "exp": datetime.now(timezone.utc) + timedelta(hours=24)
        },
        secret_key,
        algorithm="HS256"
    )

    return {
        "message": "Login successful",
        "access_token": token,
        "token_type": "bearer"
    }
