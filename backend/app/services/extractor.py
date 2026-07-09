import json

from app.services.groq_service import llm
from app.agents.prompts import SYSTEM_PROMPT


def extract_entities(text: str):

    prompt = f"""
{SYSTEM_PROMPT}

You are extracting CRM interaction information.

If this is a NEW interaction:
Return every available field.

If this is an EDIT request:
Return ONLY the fields the user wants to change.

Always return valid JSON.

Fields:
- doctor_name
- hospital
- product
- outcome
- follow_up

Conversation:

{text}
"""

    response = llm.invoke(prompt)

    try:
        return json.loads(response.content)

    except Exception:

        return {}