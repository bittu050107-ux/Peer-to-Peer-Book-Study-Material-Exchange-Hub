from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.infrastructure.database import get_db
from app.schemas.auth import RegisterRequest, RegisterResponse
from app.services.auth_service import register_user
from app.schemas.auth import LoginRequest, LoginResponse
from app.services.auth_service import login_user

router = APIRouter()


@router.post(
    "/register",
    response_model=RegisterResponse,
    status_code=status.HTTP_201_CREATED
)
async def register(
    user_data: RegisterRequest,
    db: AsyncSession = Depends(get_db)
):
    try:
        result = await register_user(
            db=db,
            name=user_data.name,
            email=str(user_data.email),
            password=user_data.password
        )

        return result

    except ValueError as error:
        raise HTTPException(
            status_code=409,
            detail=str(error)
        )

    except Exception:
        await db.rollback()
        raise HTTPException(
            status_code=500,
            detail="Registration failed"
        )


    
@router.post(
    "/login",
    response_model=LoginResponse,
    status_code=status.HTTP_200_OK
)
async def login(
    user_data: LoginRequest,
    db: AsyncSession = Depends(get_db)
):
    try:
        result = await login_user(
            db=db,
            email=str(user_data.email),
            password=user_data.password
        )
        return result

    except ValueError as error:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=str(error)
        )

    except Exception:
        await db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Login failed"
        )
