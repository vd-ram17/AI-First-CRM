from sqlalchemy import Column, Integer, String, Text, DateTime
from datetime import datetime
from app.database.database import Base

class Interaction(Base):
    __tablename__ = "interactions"

    id = Column(Integer, primary_key=True, index=True)
    doctor_name = Column(String(100))
    interaction_type = Column(String(50))
    products_discussed = Column(String(255))
    outcome = Column(String(100))
    notes = Column(Text)
    follow_up = Column(String(100))
    created_at = Column(DateTime, default=datetime.utcnow)