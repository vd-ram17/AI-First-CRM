from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.interaction import Interaction
from app.schemas.interaction import InteractionCreate

router = APIRouter(
    prefix="/interaction",
    tags=["Interaction"]
)

@router.post("/")
def create_interaction(
    interaction: InteractionCreate,
    db: Session = Depends(get_db)
):
    new_interaction = Interaction(
        doctor_name=interaction.doctor_name,
        interaction_type=interaction.interaction_type,
        products_discussed=interaction.products_discussed,
        outcome=interaction.outcome,
        notes=interaction.notes,
        follow_up=interaction.follow_up
    )

    db.add(new_interaction)
    db.commit()
    db.refresh(new_interaction)

    return {
        "message": "Interaction Saved",
        "id": new_interaction.id
    }

@router.get("/")
def get_interactions(db: Session = Depends(get_db)):
    return db.query(Interaction).all()

@router.put("/{interaction_id}")
def update_interaction(
    interaction_id: int,
    interaction: InteractionCreate,
    db: Session = Depends(get_db)
):
    db_interaction = db.query(Interaction).filter(
        Interaction.id == interaction_id
    ).first()

    if not db_interaction:
        return {"message": "Interaction not found"}

    db_interaction.doctor_name = interaction.doctor_name
    db_interaction.interaction_type = interaction.interaction_type
    db_interaction.products_discussed = interaction.products_discussed
    db_interaction.outcome = interaction.outcome
    db_interaction.notes = interaction.notes
    db_interaction.follow_up = interaction.follow_up

    db.commit()
    db.refresh(db_interaction)

    return {
        "message": "Interaction updated successfully"
    }

@router.delete("/{interaction_id}")
def delete_interaction(
    interaction_id: int,
    db: Session = Depends(get_db)
):
    interaction = db.query(Interaction).filter(
        Interaction.id == interaction_id
    ).first()

    if not interaction:
        return {"message": "Interaction not found"}

    db.delete(interaction)
    db.commit()

    return {
        "message": "Interaction deleted successfully"
    }

