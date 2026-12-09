# CareerHub — Modern Full-Stack Job Portal

CareerHub simplifies the hiring process by bringing **candidates** and **recruiters** together on one centralized recruitment platform.

## Features
- **Candidate Portal**: Search & filter jobs (role, location, type, salary), upload resumes, apply in one click, and track real-time application statuses (`Applied`, `Under Review`, `Shortlisted`, `Interview`, `Hired`, `Rejected`).
- **Recruiter Dashboard**: Post & manage job listings, review applicant profiles & resumes, update candidate pipeline stages, and track hiring analytics.
- **Centralized Recruitment Workflow**: Structured relational database schema (PostgreSQL / SQLite compatible) with JWT authentication and role-based access control (`candidate` vs `recruiter`).

## Tech Stack
- **Frontend**: Next.js (App Router / React), Tailwind CSS, Lucide Icons
- **Backend**: Node.js, Express.js, JWT Authentication, Multer (Resume Cloud/Local Storage)
- **Database**: PostgreSQL (with SQLite fallback support for zero-config local testing)

## Project Structure
```text
CareerHub-Job-Portal/
├── client/                 # Next.js Frontend Application
│   ├── src/
│   │   ├── components/     # Reusable UI components (Navbar, JobCard, StatusBadge)
│   │   ├── pages/          # Candidate Job Board, Application Tracker, Recruiter Dashboard
│   │   └── styles/         # Global CSS & Theme variables
│   └── package.json
├── server/                 # Node.js + Express REST API
│   ├── src/
│   │   ├── controllers/    # Auth, Jobs, and Applications business logic
│   │   ├── middleware/     # JWT Auth & Role guards, Resume Upload handler
│   │   ├── models/         # PostgreSQL schema & database connection
│   │   └── routes/         # RESTful API endpoints
│   └── package.json
└── README.md
```

## Quick Start

### 1. Backend Setup
```bash
cd server
npm install
cp .env.example .env
npm run dev
```

### 2. Frontend Setup
```bash
cd client
npm install
npm run dev
```
Open `http://localhost:3000` in your browser.
