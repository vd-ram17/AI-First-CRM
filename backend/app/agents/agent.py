from app.agents.tools import (
    log_interaction,
    edit_interaction,
    summarize_visit,
    schedule_followup,
    recommend_product
)


TOOLS = {
    "log": log_interaction,
    "edit": edit_interaction,
    "summary": summarize_visit,
    "followup": schedule_followup,
    "recommend": recommend_product
}