from sqlalchemy import Column, String, Integer, Text, DateTime, ForeignKey
from sqlalchemy.sql import func
from app.database import Base
import uuid


class Resume(Base):
    __tablename__ = "resumes"
    
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    file_url = Column(Text, nullable=False)
    extracted_text = Column(Text)
    analysis = Column(Text)  # Store JSON as text for SQLite
    ats_score = Column(Integer)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
