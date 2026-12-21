
import asyncio
from logging.config import fileConfig

from sqlalchemy import pool
from sqlalchemy.engine import make_url
from sqlalchemy.ext.asyncio import async_engine_from_config

from alembic import context

from app.infrastructure.database import Base, DATABASE_URL
from app.models.user import User
from app.models.role import Role

from app.models.permission import Permission
from app.models.user_role import UserRole
from app.models.role_permission import RolePermission
from app.models.refresh_session import RefreshSession
from app.models.password_reset_token import PasswordResetToken
from app.models.user_profile import UserProfile
from app.models.category import Category
from app.models.catalog_item import CatalogItem
from app.models.item_tag import ItemTag
from app.models.saved_item import SavedItem
from app.models.booking import Booking
from app.models.wallet import Wallet
from app.models.ledger_entry import LedgerEntry
from app.models.conversation_member import ConversationMember
from app.models.message import Message
from app.models.notification import Notification
from app.models.device_token import DeviceToken
from app.models.notification_preference import NotificationPreference
from app.models.media_file import MediaFile
from app.models.conversation import Conversation
from app.models.review import Review

config = context.config

if config.config_file_name is not None:
    fileConfig(config.config_file_name)

target_metadata = Base.metadata

# Use NeonDB URL from .env
database_url = make_url(DATABASE_URL).set(
    drivername="postgresql+asyncpg"
).difference_update_query(["sslmode", "channel_binding"])

config.set_main_option(
    "sqlalchemy.url",
    database_url.render_as_string(hide_password=False).replace("%", "%%")
)


def run_migrations_offline():
    url = config.get_main_option("sqlalchemy.url")
    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
        compare_type=True,
    )

    with context.begin_transaction():
        context.run_migrations()


def do_run_migrations(connection):
    context.configure(
        connection=connection,
        target_metadata=target_metadata,
        compare_type=True,
    )

    with context.begin_transaction():
        context.run_migrations()


async def run_migrations_online():
    connectable = async_engine_from_config(
        config.get_section(config.config_ini_section),
        prefix="sqlalchemy.",
        poolclass=pool.NullPool,
        connect_args={"ssl": "require"},
    )

    async with connectable.connect() as connection:
        await connection.run_sync(do_run_migrations)

    await connectable.dispose()


if context.is_offline_mode():
    run_migrations_offline()
else:
    asyncio.run(run_migrations_online())
