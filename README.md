# ⚖️ Judiciary Case Backlog Management System

An AI-powered **Judiciary Case Backlog Management System** designed to help courts manage cases, hearings, legal documents, and case-related information efficiently.

The system combines **case management, hearing management, document management, dashboard analytics, and AI-powered legal assistance** into a single web application.

---## 🌐 Live Demo

[Live Demo](https://judiciary-case-backlog.onrender.com/)

## 🚀 Features

### 📊 Dashboard

* Total cases overview
* Pending cases
* Resolved cases
* Scheduled hearings
* Total hearings
* Total documents
* Total users
* Monthly case trends
* Upcoming hearings
* Recent cases
* Recent documents

### 📁 Case Management

* Create new cases
* View case details
* Update case information
* Track case status
* Assign judges
* Assign lawyers
* Case priority management
* Case number generation

### ⚖️ Hearing Management

* Schedule hearings
* View upcoming hearings
* Track hearing status
* Courtroom management
* Judge assignment
* Hearing details

### 📄 Document Management

* Upload case documents
* PDF support
* JPG/JPEG support
* PNG support
* DOCX support
* Cloudinary-based document storage
* Recent document tracking
* Document metadata management

### 🤖 AI Case Summarization

Automatically analyzes case information and generates:

* Case summary
* Key points
* Risk level
* Recommended action

### 📑 AI Document Summarization

Upload a supported document and generate an AI-powered summary containing:

* Document summary
* Important points
* Risk assessment
* Recommended action

### 🎯 AI Priority Prediction

AI analyzes case information and recommends:

* Case priority
* Confidence score
* Reason for priority
* AI-generated assessment

### 🗓️ AI Hearing Recommendation

AI analyzes case and hearing information to recommend:

* Hearing date
* Hearing time
* Courtroom
* Recommended priority
* Estimated duration
* Reason for recommendation

### 💬 AI Legal Assistant

Users can ask questions about a specific case and receive AI-generated responses based on available case information.

### 🔐 Authentication & Authorization

* User registration
* User login
* JWT authentication
* Protected routes
* Role-based authorization
* Secure password handling
* Admin, Judge, Lawyer and Clerk roles

---

## 🧠 AI Modules

The project currently contains the following AI modules:

| Module                    | Status |
| ------------------------- | ------ |
| AI Case Summarization     | ✅      |
| AI Document Summarization | ✅      |
| AI Priority Prediction    | ✅      |
| AI Hearing Recommendation | ✅      |
| AI Legal Assistant Chat   | ✅      |

AI functionality is powered by the **Google Gemini API**.

> **Important:** AI-generated information is intended as an assistance tool and should not be treated as legal advice or a substitute for professional legal judgment.

---

## 🛠️ Technology Stack

### Frontend

* React.js
* Vite
* Axios
* React Router
* CSS
* JavaScript

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* Multer
* Cloudinary
* Google Gemini API
* Helmet
* CORS
* Morgan
* Cookie Parser

### Database & Cloud Services

* MongoDB Atlas
* Cloudinary
* Google Gemini API
* Render

---

## 📂 Project Structure

```text
Judiciary-Case-Backlog/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── public/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── validators/
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── package.json
│   └── .gitignore
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layouts/
│   │   └── pages/
│   │
│   ├── public/
│   ├── package.json
│   └── .gitignore
│
├── .gitignore
└── README.md
```

---

## 🔄 Application Architecture

```text
                    User
                     │
                     ▼
              React Frontend
                     │
                     │ /api/*
                     ▼
              Express Backend
                     │
        ┌────────────┼────────────┐
        │            │            │
        ▼            ▼            ▼
   MongoDB Atlas  Cloudinary   Gemini API
        │            │            │
        └────────────┼────────────┘
                     │
                     ▼
              Judiciary System
```

The application is configured so that the React production build can be served directly by the Express backend.

Therefore, the complete application can run through a **single deployment and single URL**.

---

## 💻 Local Installation

### 1. Clone the repository

```bash
git clone https://github.com/shivapathak-code/Judiciary-Case-Backlog.git
```

### 2. Move into the project

```bash
cd Judiciary-Case-Backlog
```

### 3. Install backend dependencies

```bash
cd backend
npm install
```

### 4. Install frontend dependencies

Open another terminal:

```bash
cd frontend
npm install
```

---

## 🔐 Environment Variables

### Backend

Create:

```text
backend/.env
```

Add the required environment variables:

```env
PORT=5000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

GEMINI_API_KEY=your_gemini_api_key
```

Use the exact variable names required by your backend configuration.

### Frontend

The frontend uses:

```javascript
baseURL: "/api"
```

Therefore, when frontend and backend are served from the same production domain, no separate backend URL is required in the frontend API configuration.

---

## ▶️ Running the Project Locally

### Start Backend

```bash
cd backend
npm run dev
```

Backend:

```text
http://localhost:5000
```

### Start Frontend

```bash
cd frontend
npm run dev
```

Frontend:

```text
http://localhost:5173
```

---

## 🔗 API Modules

### Authentication

```text
/api/auth
```

### Cases

```text
/api/cases
```

### Hearings

```text
/api/hearings
```

### Dashboard

```text
/api/dashboard
```

### Documents

```text
/api/documents
```

### AI

```text
/api/ai
```

---

## 🤖 AI API Endpoints

### AI Case Summary

```http
POST /api/ai/summarize/:caseId
```

Generates an AI-powered case summary.

### Regenerate Case Summary

```http
POST /api/ai/summarize/:caseId/regenerate
```

Regenerates an existing case summary.

### Get AI Summary

```http
GET /api/ai/summarize/:caseId
```

Fetches the stored AI summary.

### AI Document Summary

```http
POST /api/ai/summarize-file
```

Accepts a supported document and generates an AI summary.

### AI Priority Prediction

```http
POST /api/ai/priority/:caseId
```

Generates an AI-based case priority prediction.

### AI Hearing Recommendation

```http
POST /api/ai/hearing-recommendation/:caseId
```

Generates an AI-based hearing recommendation.

### AI Legal Assistant

```http
POST /api/ai/chat/:caseId
```

Allows users to ask questions about a specific case.

---

## ☁️ Deployment

The application is designed to be deployed on **Render**.

Because the Express backend serves the frontend production build from:

```text
backend/src/public/
```

the application can be deployed as a single Render Web Service.

### Render Configuration

**Root Directory**

```text
backend
```

**Build Command**

```bash
npm install
```

**Start Command**

```bash
npm start
```

The backend must contain a production start script similar to:

```json
{
  "scripts": {
    "start": "node src/server.js"
  }
}
```

---

## 📦 Production Architecture

```text
                    Render
                      │
              One Web Service
                      │
              Express + React
                      │
          ┌───────────┴───────────┐
          │                       │
      React UI                  /api
          │                       │
          └───────────┬───────────┘
                      │
              External Services
                      │
       ┌──────────────┼──────────────┐
       │              │              │
       ▼              ▼              ▼
 MongoDB Atlas    Cloudinary    Gemini API
```

---

## 🔒 Security

The project includes:

* JWT authentication
* Protected API routes
* Role-based authorization
* Helmet security middleware
* CORS configuration
* HTTP-only cookie support
* Environment variable based secrets
* File upload validation
* File size limits
* Centralized error handling

### Never commit secrets

Do not upload:

```text
.env
API keys
JWT secrets
MongoDB passwords
Cloudinary secrets
Gemini API keys
```

These values should be configured through environment variables.

---

## 📄 Supported Documents

The document management system supports:

```text
PDF
JPG
JPEG
PNG
DOCX
```

AI document summarization currently focuses on supported PDF/image document processing.

---

## 🎯 Project Goals

The main objective of this project is to provide a centralized platform that can help judiciary-related users:

* Manage case information
* Track case backlog
* Organize hearings
* Manage legal documents
* Identify case priorities
* Generate AI-assisted summaries
* Get hearing recommendations
* Interact with an AI legal assistant
* Monitor important case information through dashboards

---

## 🔮 Future Improvements

Possible future enhancements include:

* Advanced OCR for scanned documents
* Multi-language AI summaries
* Voice-based legal assistant
* Advanced case prediction
* Automated hearing conflict detection
* Email notifications
* SMS notifications
* Calendar integration
* Advanced analytics
* Case backlog forecasting
* Court workload prediction
* AI-powered document classification
* Fine-grained permission management

---

## ⚠️ Disclaimer

This project is an educational and software-development project.

AI-generated summaries, predictions, recommendations, and responses are provided for **assistance and informational purposes only**. They should not be considered legal advice, legal opinions, or a replacement for qualified legal professionals or official judicial processes.

---

## 👨‍💻 Author

**Shiva Pathak**

B.Tech — Computer Science & Engineering

---

## ⭐ Project

If you find this project useful, consider giving the repository a ⭐ on GitHub.

**Judiciary Case Backlog Management System**
AI-powered case management, document analysis, priority prediction, hearing recommendations, and legal assistance.
