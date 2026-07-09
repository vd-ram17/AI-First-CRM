from langchain_core.tools import tool
from app.services.extractor import extract_entities

@tool
def log_interaction(interaction: str):
    """
    Save a new HCP interaction.
    """
    return {
        "status": "success",
        "tool": "Log Interaction",
        "message": interaction
    }


@tool
def edit_interaction(interaction: str):
    """
    Update only the fields mentioned by the user.
    """

    updated_fields = extract_entities(interaction)

    return {
        "status": "success",
        "tool": "Edit Interaction",
        "updated_fields": updated_fields
    }


from app.services.groq_service import llm

@tool
def summarize_visit(notes: str):
    """
    Generate a professional visit summary.
    """

    prompt = f"""
Summarize the following HCP interaction professionally.

Interaction:
{notes}

Keep the summary under 100 words.
"""

    response = llm.invoke(prompt)

    return {
        "status": "success",
        "tool": "Visit Summary",
        "summary": response.content
    }


@tool
def schedule_followup(details: str):
    """
    Generate a CRM follow-up plan.
    """

    prompt = f"""
You are an AI assistant for a Healthcare CRM used by Medical Representatives.

Analyze the following interaction and return ONLY the format below.

Interaction:
{details}

STRICT RULES:
- Do NOT write emails.
- Do NOT write letters.
- Do NOT use "Dear".
- Do NOT add greetings.
- Do NOT add signatures.
- Do NOT explain anything.
- Return ONLY the template below.

Template:

Recommended Follow-up Date:
<One short line>

Priority:
High / Medium / Low

Next Action:
<One short line>

Reason:
<One short line>

Materials to Carry:
• Item 1
• Item 2
• Item 3

Expected Outcome:
<One short line>

Return ONLY this format.
"""

    response = llm.invoke(prompt)

    return response.content


@tool
def recommend_product(context: str):
    """
    Recommend the most suitable product based on the doctor's interaction.
    """

    prompt = f"""
You are an AI assistant for a Healthcare CRM used by Medical Representatives.

Analyze the interaction below and recommend the most suitable product.

Interaction:
{context}

STRICT RULES:
- Do NOT write emails.
- Do NOT write letters.
- Do NOT greet the doctor.
- Return ONLY the CRM recommendation.
- Keep the answer under 120 words.

Return EXACTLY in this format:

Recommended Product:
<Product Name>

Reason:
<Why this product fits>

Key Benefits:
• Benefit 1
• Benefit 2
• Benefit 3

Suggested Pitch:
<One short sales pitch>

Expected Outcome:
<One short line>
"""

    response = llm.invoke(prompt)

    return response.content