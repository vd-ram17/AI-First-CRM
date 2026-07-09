from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.hcp import HCP
from app.schemas.hcp import HCPCreate

router = APIRouter(
    prefix="/hcp",
    tags=["HCP"]
)

# CREATE HCP
@router.post("/")
def create_hcp(hcp: HCPCreate, db: Session = Depends(get_db)):
    new_hcp = HCP(
        doctor_name=hcp.doctor_name,
        specialization=hcp.specialization,
        hospital=hcp.hospital,
        city=hcp.city,
        phone=hcp.phone,
        email=hcp.email
    )

    db.add(new_hcp)
    db.commit()
    db.refresh(new_hcp)

    return {
        "message": "HCP Created Successfully",
        "id": new_hcp.id
    }

# READ ALL HCPs
@router.get("/")
def get_all_hcps(db: Session = Depends(get_db)):
    return db.query(HCP).all()

# UPDATE HCP
@router.put("/{id}")
def update_hcp(id: int, hcp: HCPCreate, db: Session = Depends(get_db)):
    doctor = db.query(HCP).filter(HCP.id == id).first()

    if not doctor:
        return {"message": "HCP Not Found"}

    doctor.doctor_name = hcp.doctor_name
    doctor.specialization = hcp.specialization
    doctor.hospital = hcp.hospital
    doctor.city = hcp.city
    doctor.phone = hcp.phone
    doctor.email = hcp.email

    db.commit()
    db.refresh(doctor)

    return {
        "message": "HCP Updated Successfully",
        "doctor": doctor
    }


# DELETE HCP
@router.delete("/{id}")
def delete_hcp(id: int, db: Session = Depends(get_db)):
    doctor = db.query(HCP).filter(HCP.id == id).first()

    if not doctor:
        return {"message": "HCP Not Found"}

    db.delete(doctor)
    db.commit()

    return {
        "message": "HCP Deleted Successfully"
    }