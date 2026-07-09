from sqlalchemy.orm import Session
from app.models.interaction import Interaction


def get_latest_interaction(db: Session):

    return (
        db.query(Interaction)
        .order_by(Interaction.id.desc())
        .first()
    )