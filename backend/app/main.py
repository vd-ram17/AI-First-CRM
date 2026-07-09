from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI
from app.database.database import Base, engine

# Import all models
from app.models.user import User
from app.models.hcp import HCP
from app.models.interaction import Interaction
from app.models.followup import FollowUp
from app.routers import hcp
from app.routers import interaction
from app.routers import chat 

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI First CRM",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(hcp.router)
app.include_router(interaction.router)
app.include_router(chat.router)

@app.get("/")
def home():
    return {
        "message": "AI First CRM Backend Running"
    }

@app.get("/health")
def health():
    return {
        "status": "OK"
    }