# COMPLY-AI: Real-Time Loan Compliance Intelligence

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Python](https://img.shields.io/badge/python-3.12-blue?logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Firebase](https://img.shields.io/badge/Firebase-Admin-FFCA28?logo=firebase&logoColor=black)

**COMPLY-AI** is an advanced, real-time compliance monitoring system designed for financial institutions. It automatically detects loan policy violations, calculates risk scores using ML-driven logic, and provides actionable AI recommendations to compliance officers.

## 🚀 Key Features

### 🧠 Intelligent Detection
- **Real-Time Monitoring**: Analyzes loan transactions as they occur (-20ms latency).
- **ML Risk Scoring**: Evaluates violations based on weighted factors (DTI, LTV, Credit Score).
- **AI Recommendations**: Suggests immediate actions (e.g., "Freeze Rate", "Request Appraisal") based on violation severity.

### 🛡️ Robust Architecture
- **Dual-Database System**:
  - **Primary (Write)**: SQLite for immediate, offline-capable persistence.
  - **Cloud Sync**: Background service synchronizes data to **Firebase Firestore** for real-time dashboard updates.
- **Resiliance**: Functions even if cloud connectivity is intermittent.

### 📊 Comprehensive Dashboard
- **Live Feed**: WebSocket-like updates of new violations.
- **Analysis Center**: Visual breakdown of violation types and severity trends.
- **System Diagnostics**: Built-in "System Test" panel to verify Auth, Database, and API health instantly.

### 🔒 Security
- **Role-Based Access Control (RBAC)**: Distinct permissions for Viewers, Officers, and Admins.
- **Hybrid Auth**: Supports both Google Sign-In and Enterprise SSO (Email/Password).

---

## 🛠️ Technological Stack

### Backend (`/backend`)
- **Framework**: Python FastAPI
- **Database**: SQLite (Local) + Firebase Firestore (Cloud)
- **ML/Logic**: `scikit-learn` style weighted random sampling for simulation.
- **Testing**: `pytest` suite with mocking.

### Frontend (`/frontend`)
- **Framework**: React (Vite)
- **Styling**: Modern CSS (Glassmorphism, Dark Mode, Animations).
- **State**: React Hooks + Firebase Client SDK.
- **Visualization**: Recharts for trend analysis.

---

## ⚡ Quick Start Guide

### Prerequisites
- Python 3.9+
- Node.js 16+
- Firebase Project Credentials

### 1. Backend Setup
The backend handles data generation, storage, and sync.

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configuration
cp .env.example .env
# (Optional) Place your 'serviceAccountKey.json' in backend/ for full Firebase sync
```

**Run the Server:**
```bash
uvicorn main:app --reload --port 8000
```
- API Docs: `http://localhost:8000/docs`
- Health Check: `http://localhost:8000/api/health/detailed`

### 2. Frontend Setup
The frontend visualizes the data and manages user interactions.

```bash
cd frontend

# Install dependencies
npm install

# Configuration: Update src/firebase.js with your Firebase Config
```

**Run the UI:**
```bash
npm run dev
```
- Access at: `http://localhost:5173`

---

## 🔑 Usage

### Default Login
If you have seeded the database or created the admin user:
- **Email**: `admin@metrobank.com`
- **Password**: `password`

### System Test
Navigate to the **System Test** tab in the dashboard to run a full diagnostic suite on your deployment.

---

## 📂 Project Structure

```
comply-ai/
├── backend/
│   ├── core/           # Config, DB Connection
│   ├── ml_models/      # Detection Logic
│   ├── models/         # Pydantic Schemas
│   ├── routes/         # API Endpoints
│   ├── services/       # Business Logic (Auth, Sync, Archive)
│   └── tests/          # Pytest Suite
├── frontend/
│   ├── src/
│   │   ├── components/ # Reusable UI Components
│   │   ├── pages/      # Dashboard, Analysis, Login
│   │   └── styles/     # CSS modules
└── README.md
```

## 📄 License
MIT License.
