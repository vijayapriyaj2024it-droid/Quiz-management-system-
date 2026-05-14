# 📘 Online Quiz Management System

## Overview
The Online Quiz Management System is a web-based application designed to create, manage, and evaluate quizzes efficiently. It supports role-based access for admins, instructors, and students, enabling smooth quiz creation, participation, and result analysis.

---

# 📊 Data Handling Notes

The system manages quiz-related data with structured storage and validation:

- Question Normalization — Ensures all questions follow a consistent format (MCQ, True/False, etc.)
- Auto Evaluation Engine — Calculates scores instantly based on correct answers
- Attempt Tracking — Stores user attempts with timestamps and scores
- Result Aggregation — Generates performance summaries per quiz and per user
- Data Integrity Checks — Prevents duplicate submissions and invalid inputs

All computed or derived fields (like score, percentage) are dynamically generated and stored when required.

---

# ⚙️ API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/register` | Register a new user |
| POST | `/api/v1/login` | User authentication |
| POST | `/api/v1/quiz/create` | Create a new quiz |
| GET | `/api/v1/quiz/list` | Fetch all quizzes |
| GET | `/api/v1/quiz/{id}` | Get quiz details |
| POST | `/api/v1/quiz/attempt` | Submit quiz answers |
| GET | `/api/v1/results/{userId}` | View user results |

---

# 🚀 Backend Setup

```bash
cd backend
python3 -m venv ../.venv
source ../.venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

API runs on:

```bash
http://127.0.0.1:8000
```

---

# 💻 Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

UI runs on:

```bash
http://localhost:5173
```

(or 5174 if the port is busy)

---

# 🧪 Testing

```bash
cd backend
pytest tests/ -v
```

---

# 👥 User Roles

## Admin
- Manage users
- Monitor system activity

## Instructor
- Create & manage quizzes
- View student performance

## Student
- Attempt quizzes
- View scores and history

---

# 📈 Features

- Secure login & authentication
- Real-time quiz submission
- Automatic scoring system
- Leaderboard / performance tracking
- Responsive UI

---

# 🗂️ Project Structure

```text
project-root/
│
├── backend/
│   ├── app/
│   ├── tests/
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   └── package.json
│
└── README.md
```
