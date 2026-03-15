from sqlalchemy import Column, String, Integer, DateTime, Text, ForeignKey
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.sql import func
from app.database import Base
import uuid
import json


class MockInterview(Base):
    __tablename__ = "mock_interviews"
    
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    question = Column(Text, nullable=False)
    audio_url = Column(Text)
    transcript = Column(Text)
    duration_seconds = Column(Integer)
    feedback = Column(Text)  # Store JSON as text for SQLite
    scores = Column(Text)  # Store JSON as text for SQLite
    created_at = Column(DateTime(timezone=True), server_default=func.now())
