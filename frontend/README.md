# AI CRM HCP Module

## Overview
AI-first CRM system to log interactions with Healthcare Professionals (HCPs) using a form or AI chat.

## Features
- Log interactions via form
- AI Chat for interaction processing
- Tool-based routing (log, edit, summarize, extract, follow-up)
- View all saved interactions

## Tech Stack
- Frontend: React (Vite)
- Backend: FastAPI (Python)
- Database: In-memory (demo)

## APIs
- POST /ai/chat
- POST /interaction/log
- GET /interaction/all

## How to Run

### Backend
cd backend  
pip install fastapi uvicorn  
python -m uvicorn main:app --reload  

### Frontend
cd frontend  
npm install  
npm run dev  

## Notes
- Uses tool-based AI logic (LangGraph concept)
- Can be extended with PostgreSQL and real LLM

## AI Agent (LangGraph Concept)
The system uses a tool-based AI routing approach inspired by LangGraph,
where user input is dynamically routed to specific tools.