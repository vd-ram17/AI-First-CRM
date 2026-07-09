from sqlalchemy import Column, Integer, String, Date
from app.database.database import Base

class FollowUp(Base):
    __tablename__ = "followups"

    id = Column(Integer, primary_key=True, index=True)
    doctor_name = Column(String(100))
    task = Column(String(255))
    due_date = Column(Date)
    status = Column(String(30), default="Pending")