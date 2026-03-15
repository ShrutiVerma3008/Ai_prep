from sqlalchemy import Column, String, Integer, Text, DECIMAL
from app.database import Base
import uuid


class DSAProblem(Base):
    __tablename__ = "dsa_problems"
    
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    title = Column(String(500), nullable=False)
    difficulty = Column(String(20), nullable=False, index=True)
    topics = Column(Text)  # Store JSON array as text for SQLite
    companies = Column(Text)  # Store JSON array as text for SQLite
    leetcode_url = Column(Text)
    description = Column(Text)
    acceptance_rate = Column(DECIMAL(5, 2))
    frequency_score = Column(Integer, default=0)
