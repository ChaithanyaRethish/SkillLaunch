# 🚀 SkillLaunch – Placement Preparation Platform

SkillLaunch is a full-stack web-based learning and placement preparation platform designed to help students enhance their technical skills and prepare for career opportunities.

The platform provides a centralized space for accessing learning resources, coding materials, placement experiences and AI-powered assistance.

## ✨ Key Features

- **User Authentication:** Secure user registration and login.
- **Role-Based Access Control (RBAC):** Different access permissions based on user roles.
- **Learning Resources:** Access and share curated educational materials.
- **Coding Resources:** A centralized collection of coding materials for technical preparation.
- **Placement Experiences:** Share and explore placement preparation experiences.
- **Content Approval Workflow:** Manage and review submitted learning resources.
- **AI-Powered Assistance:** Integrated AI capabilities using OpenRouter LLM APIs to assist users.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js |
| Backend | Node.js, Express.js |
| Database | MySQL |
| AI Integration | OpenRouter API (LLMs) |
| Version Control | Git, GitHub |

## 📂 Project Structure

```text
SkillLaunch/
│
├── frontend/          # React.js frontend
│
├── backend/           # Node.js and Express.js backend
│
├── .gitignore
└── README.md
```

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/ChaithanyaRethish/SkillLaunch.git
cd SkillLaunch
```

### 2. Set up the Backend

```bash
cd backend
npm install
```

Configure the required environment variables in a `.env` file according to your backend configuration.

These may include:
- Database connection details
- Server port
- OpenRouter API key

Start the backend using the start script defined in `package.json`.

### 3. Set up the Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Start the React development server using the script defined in `package.json`.

### 4. Database Configuration

- Create a MySQL database.
- Configure the database connection in the backend environment variables.
- Set up the required tables using the project's database schema.

## 🤖 AI Integration

SkillLaunch incorporates OpenRouter API to connect with Large Language Models (LLMs), providing AI-powered assistance within the platform.

## 🎯 Project Objective

The main objective of SkillLaunch is to make placement preparation and skill development more accessible by bringing learning resources, coding materials, placement experiences and AI-powered assistance together in one platform.
---

⭐ If you find this project interesting, consider giving the repository a star!
