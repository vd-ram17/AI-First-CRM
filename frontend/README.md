# AI-First CRM for Healthcare Professionals

## Project Overview

AI-First CRM is a full-stack Healthcare Customer Relationship Management (CRM) application developed for Medical Representatives. The system enables users to manage Healthcare Professionals (HCPs), log doctor interactions, and utilize an AI Assistant powered by LangGraph and Groq LLM to automate CRM workflows.

Instead of manually completing interaction forms, users can describe interactions using natural language. The AI extracts structured information, updates interaction details, generates visit summaries, recommends follow-up actions, and suggests suitable products.

---

# Features

## CRM Features

- Dashboard with live statistics
- Healthcare Professional (HCP) Management
- Add, View and Delete Doctors
- Log Doctor Interactions
- View Interaction History
- Reports Dashboard

## AI Features

- AI-powered Interaction Logging
- AI-powered Edit Interaction
- AI Visit Summary
- AI Follow-up Planner
- AI Product Recommendation

---

# LangGraph AI Tools

The application implements five LangGraph tools:

| Tool | Description |
|------|-------------|
| Log Interaction | Extracts structured interaction details from natural language |
| Edit Interaction | Updates only the requested interaction fields |
| Visit Summary | Generates a professional CRM visit summary |
| Follow-up Planner | Suggests follow-up actions for Medical Representatives |
| Product Recommendation | Recommends suitable products based on the interaction |

---

# Technology Stack

## Frontend

- React
- React Router
- Axios

## Backend

- FastAPI
- SQLAlchemy
- Uvicorn

## Database

- PostgreSQL

## Artificial Intelligence

- LangGraph
- LangChain
- Groq LLM

---

# System Architecture

```
                React Frontend
                      │
                      ▼
              FastAPI Backend
                      │
                      ▼
              LangGraph Workflow
                      │
          ┌───────────┼───────────┐
          ▼           ▼           ▼
     AI Tools     Groq LLM    PostgreSQL
```

---

# LangGraph Workflow

```
User Prompt
      │
      ▼
Intent Detection
      │
      ▼
LangGraph Tool Selection
      │
      ▼
Tool Execution
      │
      ▼
LLM Response
      │
      ▼
Frontend Update
```

---

# Project Structure

```
crm-ai-hcp/

├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── app/
│   │   ├── agents/
│   │   ├── models/
│   │   ├── routers/
│   │   ├── services/
│   │   └── tools/
│   ├── requirements.txt
│   └── main.py
│
└── README.md
```

---

# Installation

## Backend

```bash
cd backend

python -m venv .venv

.venv\Scripts\activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

## Frontend

```bash
cd frontend

npm install

npm start
```

---

# API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | /hcp | Get all Healthcare Professionals |
| POST | /hcp | Add Healthcare Professional |
| GET | /interaction | Get all interactions |
| POST | /interaction | Create interaction |
| POST | /chat | AI Assistant |

---

# Application Modules

- Dashboard
- HCP Management
- Log Interaction
- View Interactions
- AI Assistant
- Reports

---

# Sample AI Prompts

### Log Interaction

```
Today I met Dr Ravi at Apollo Hospital.
We discussed Medicine A.
The doctor showed positive interest.
Please follow up next Monday.
```

### Edit Interaction

```
Actually the doctor was Dr John.
Change the outcome to Negative.
```

### Visit Summary

```
Summarize today's interaction.
```

### Follow-up Planner

```
Suggest a follow-up plan.
```

### Product Recommendation

```
Recommend a product for this doctor.
```

---

# Screenshots

- Dashboard
- HCP Management
- Log Interaction
- View Interactions
- Reports
- AI Assistant

(Add screenshots after completing the project.)

---

# Future Improvements

- Persistent AI memory using PostgreSQL
- Authentication & Authorization
- Export Reports (PDF/Excel)
- Analytics Dashboard
- Calendar Integration
- Email Notifications

---

# Developed By

**Final Year Project (2022–2026)**

AI-First CRM for Healthcare Professionals using **React, FastAPI, PostgreSQL, LangGraph, and Groq LLM**.