def detect_tool(message: str):
    """
    Decide which LangGraph tool should handle the message.
    """

    text = message.lower()

    edit_keywords = [
        "actually",
        "change",
        "correct",
        "update",
        "edit",
        "instead",
        "sorry",
    ]

    for word in edit_keywords:
        if word in text:
            return "edit_interaction"

    return "log_interaction"
