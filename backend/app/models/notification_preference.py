import uuid

from sqlalchemy import Boolean, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column

from app.infrastructure.database import Base


class NotificationPreference(Base):
    __tablename__ = "notification_preferences"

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

    email_enabled: Mapped[bool] = mapped_column(
        Boolean, default=True, nullable=False
    )

    push_enabled: Mapped[bool] = mapped_column(
        Boolean, default=True, nullable=False
    )

    chat_enabled: Mapped[bool] = mapped_column(
        Boolean, default=True, nullable=False
    )