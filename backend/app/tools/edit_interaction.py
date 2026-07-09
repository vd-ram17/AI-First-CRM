import re


def edit_interaction(message: str, current_data: dict):
    """
    Updates only the fields mentioned in the user's correction.
    """

    updated = current_data.copy()

    # Update doctor name
    doctor_match = re.search(
        r"(?:doctor(?:'s)? name was|name was|Dr\.?)\s+([A-Za-z ]+)",
        message,
        re.IGNORECASE,
    )

    if doctor_match:
        updated["doctor_name"] = doctor_match.group(1).strip()

    # Update outcome / sentiment
    if "positive" in message.lower():
        updated["outcome"] = "Positive"

    elif "negative" in message.lower():
        updated["outcome"] = "Negative"

    return updated