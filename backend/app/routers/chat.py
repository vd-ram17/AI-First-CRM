from fastapi import APIRouter

from app.schemas.chat import ChatRequest

from app.agents.graph import run_agent
from app.services.extractor import extract_entities

from app.tools.tool_router import detect_tool
from app.tools.edit_interaction import edit_interaction

router = APIRouter(
    prefix="/chat",
    tags=["AI Chat"]
)

# Temporary in-memory storage
# (Later this should be replaced with PostgreSQL)
current_interaction = {}


@router.post("/")
def chat(request: ChatRequest):

    global current_interaction

    # ----------------------------
    # Validate Input
    # ----------------------------

    if not request.message.strip():
        return {
            "response": "Please enter a message.",
            "tool": "none",
            "data": {}
        }

    tool = detect_tool(request.message)

    # ----------------------------
    # Tool 1 : Log Interaction
    # ----------------------------

    if tool == "log_interaction":

        ai_response = run_agent(request.message)

        extracted = extract_entities(request.message)

        if not extracted:
            return {
                "response": "Unable to extract interaction details.",
                "tool": tool,
                "data": {}
            }

        current_interaction = extracted

        return {
            "response": ai_response,
            "tool": tool,
            "data": extracted
        }

    # ----------------------------
    # Tool 2 : Edit Interaction
    # ----------------------------

    elif tool == "edit_interaction":

        if not current_interaction:
            return {
                "response": "No interaction found. Please log an interaction first.",
                "tool": tool,
                "data": {}
            }

        updated = edit_interaction(
            request.message,
            current_interaction
        )

        current_interaction = updated

        return {
            "response": "Interaction updated successfully.",
            "tool": tool,
            "data": updated
        }

    # ----------------------------
    # Default
    # ----------------------------

    return {
        "response": "Unable to determine tool.",
        "tool": "unknown",
        "data": {}
    }