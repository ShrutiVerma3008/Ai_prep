from sqlalchemy import Column, String, Integer, Text, DateTime, ForeignKey, UniqueConstraint
from sqlalchemy.sql import func
from app.database import Base
import uuid


class UserProblemAttempt(Base):
    __tablename__ = "user_problem_attempts"
    
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    problem_id = Column(String(36), ForeignKey("dsa_problems.id", ondelete="CASCADE"), nullable=False)
    status = Column(String(20), nullable=False)  # solved, attempted, skipped
    attempts_count = Column(Integer, default=1)
    time_taken_minutes = Column(Integer)
    solution_code = Column(Text)
    notes = Column(Text)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    last_attempted = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())
    
    __table_args__ = (
        UniqueConstraint('user_id', 'problem_id', name='uq_user_problem'),
    )
