from pydantic import BaseModel
from typing import Optional

class InteractionCreate(BaseModel):
    doctor_name: str
    interaction_type: str
    products_discussed: Optional[str] = None
    outcome: Optional[str] = None
    notes: Optional[str] = None
    follow_up: Optional[str] = None