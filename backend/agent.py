from langchain.tools import tool

# Tool 1: Log Interaction
@tool
def log_interaction(text: str):
    return f"Interaction logged: {text}"

# Tool 2: Edit Interaction
@tool
def edit_interaction(text: str):
    return f"Interaction updated: {text}"

# Tool 3: Summarize
@tool
def summarize(text: str):
    return f"Summary: {text[:30]}..."

# Tool 4: Extract Entities
@tool
def extract_entities(text: str):
    return {"doctor": "Dr Sharma"}

# Tool 5: Suggest Follow-up
@tool
def suggest_followup(text: str):
    return "Schedule next meeting in 2 weeks"

tools = [
    log_interaction,
    edit_interaction,
    summarize,
    extract_entities,
    suggest_followup
]