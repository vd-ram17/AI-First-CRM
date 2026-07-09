from typing import TypedDict, List, Dict, Any


class CRMState(TypedDict):

    user_input: str
    intent: str

    extracted_data: Dict[str, Any]

    current_interaction: Dict[str, Any]

    tool_result: str

    response: str

    tool: str