from langgraph.graph import StateGraph, END

from app.agents.state import CRMState
from app.services.groq_service import llm
from app.agents.agent import TOOLS


def detect_intent(state: CRMState):

    message = state["user_input"].lower()

    edit_words = [
        "edit",
        "update",
        "change",
        "correct",
        "actually",
        "sorry",
    ]

    summary_words = [
        "summary",
        "summarize",
        "brief",
        "recap",
    ]

    followup_words = [
        "follow",
        "follow-up",
        "next visit",
        "next meeting",
    ]

    recommend_words = [
        "recommend",
        "suggest",
        "product",
        "medicine",
    ]

    if any(word in message for word in edit_words):
        state["intent"] = "edit"

    elif any(word in message for word in summary_words):
        state["intent"] = "summary"

    elif any(word in message for word in followup_words):
        state["intent"] = "followup"

    elif any(word in message for word in recommend_words):
        state["intent"] = "recommend"

    else:
        state["intent"] = "log"

    return state


def execute_tool(state: CRMState):

    tool = TOOLS[state["intent"]]

    # Log Interaction
    if state["intent"] == "log":

        result = tool.invoke(state["user_input"])

        state["current_interaction"] = result

    # Edit Interaction
    elif state["intent"] == "edit":

        combined = {
            "interaction": state.get("current_interaction", {}),
            "correction": state["user_input"]
        }

        result = tool.invoke(str(combined))

        state["current_interaction"] = result

    # Summary / Follow-up / Recommendation
    else:

        result = tool.invoke(
            str(state.get("current_interaction", {}))
        )

    state["tool_result"] = str(result)

    return state

def generate_response(state: CRMState):

    state["response"] = state["tool_result"]

    return state


workflow = StateGraph(CRMState)

workflow.add_node("detect", detect_intent)
workflow.add_node("tool", execute_tool)
workflow.add_node("response", generate_response)

workflow.set_entry_point("detect")

workflow.add_edge("detect", "tool")
workflow.add_edge("tool", "response")
workflow.add_edge("response", END)

graph = workflow.compile()


def run_agent(message: str):

    result = graph.invoke(
    {
        "user_input": message,
        "intent": "",
        "extracted_data": {},
        "current_interaction": {},
        "tool_result": "",
        "response": "",
        "tool": ""
    }
)

    return result["response"]