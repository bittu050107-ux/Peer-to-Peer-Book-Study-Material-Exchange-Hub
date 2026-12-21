import uuid
from decimal import Decimal

from sqlalchemy import ForeignKey, Numeric, String
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column

from app.infrastructure.database import Base


class Wallet(Base):
    __tablename__ = "wallets"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4
    )

    user_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("users.id", ondelete="CASCADE"),
        unique=True,
        nullable=False
    )

    available_balance: Mapped[Decimal] = mapped_column(
        Numeric(12, 2), default=0, nullable=False
    )

    escrow_balance: Mapped[Decimal] = mapped_column(
        Numeric(12, 2), default=0, nullable=False
    )

    currency: Mapped[str] = mapped_column(
        String(10), default="INR", nullable=False
    )