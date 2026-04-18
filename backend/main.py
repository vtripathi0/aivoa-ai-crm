from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# ✅ CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =========================
# MODELS
# =========================

class Message(BaseModel):
    message: str

class Interaction(BaseModel):
    hcp_name: str
    interaction_type: str
    notes: str
    sentiment: str
    follow_up: str

# =========================
# TEMP DATABASE
# =========================

interactions = []

# =========================
# ROUTES
# =========================

@app.get("/")
def home():
    return {"message": "Backend running"}

# 🔥 SAVE INTERACTION
@app.post("/interaction/log")
def save_interaction(data: Interaction):
    interactions.append(data.dict())
    return {
        "message": "Interaction saved",
        "data": data
    }

# 🔥 GET ALL INTERACTIONS
@app.get("/interaction/all")
def get_all_interactions():
    return interactions

# =========================
# TOOL FUNCTIONS
# =========================

def log_interaction(text):
    return {
        "tool": "log_interaction",
        "summary": text,
        "status": "saved"
    }

def edit_interaction(text):
    return {
        "tool": "edit_interaction",
        "message": "Interaction updated"
    }

def summarize(text):
    return {
        "tool": "summarize",
        "summary": text[:40]
    }

def extract_entities(text):
    return {
        "tool": "extract_entities",
        "hcp_name": "Dr Sharma"
    }

def suggest_followup(text):
    return {
        "tool": "suggest_followup",
        "follow_up": "Meet again next week"
    }

# =========================
# CHAT ENDPOINT
# =========================

@app.post("/ai/chat")
def chat(msg: Message):
    text = msg.message.lower()

    if "edit" in text:
        return edit_interaction(text)

    elif "summary" in text:
        return summarize(text)

    elif "follow" in text:
        return suggest_followup(text)

    elif "extract" in text:
        return extract_entities(text)

    elif "log" in text:
        return log_interaction(text)

    # default
    hcp_name = "Unknown"
    if "dr" in text:
        hcp_name = "Dr Sharma"

    sentiment = "neutral"
    if "good" in text:
        sentiment = "positive"
    elif "bad" in text:
        sentiment = "negative"

    return {
        "hcp_name": hcp_name,
        "summary": msg.message,
        "sentiment": sentiment
    }