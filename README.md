# Digital Taibah

A full-stack web application built with **Django** and **React** for the **Digital Taibah** project.

## Tech Stack

### Backend

* Python 3.11+
* Django
* Django REST Framework
* django-cors-headers

### Frontend

* React
* Vite
* React Router DOM

---

# Project Structure

```
digital-taibah/
│
├── backend/              # Django Backend
│   ├── manage.py
│   └── ...
│
├── frontend/             # React Frontend
│   ├── src/
│   └── ...
│
├── venv/                 # Python Virtual Environment
│
├── requirements.txt
└── README.md
```

---

# Prerequisites

Before running the project, install:

* Python 3.11 or newer
* Node.js (LTS)
* npm
* Git (optional)

Verify your installation:

```bash
python --version
node -v
npm -v
```

---

# Clone the Repository

```bash
git clone https://github.com/<your-username>/digital-taibah.git
cd digital-taibah
```

Replace `<your-username>` with your GitHub username.

---

# Backend Setup (Django)

## 1. Create a Virtual Environment

Windows

```bash
python -m venv venv
```

Activate it

Command Prompt

```cmd
venv\Scripts\activate
```

PowerShell

```powershell
venv\Scripts\Activate.ps1
```

---

## 2. Install Python Dependencies

```bash
pip install -r requirements.txt
```

---

## 3. Apply Database Migrations

```bash
cd backend

python manage.py migrate
```

---

## 4. Run the Django Server

```bash
python manage.py runserver
```

The backend will be available at:

```
http://127.0.0.1:8000
```

---

# Frontend Setup (React)

Open a new terminal.

Go to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

The frontend will be available at:

```
http://localhost:5173
```

---

# Running the Project

You need **two terminals**.

### Terminal 1

```bash
cd backend

venv\Scripts\activate      # Windows

python manage.py runserver
```

### Terminal 2

```bash
cd frontend

npm install        # First time only

npm run dev
```

Open:

Frontend

```
http://localhost:5173
```

Backend

```
http://127.0.0.1:8000
```

---

# Installing New Python Packages

Whenever a new package is installed, update the requirements file:

```bash
pip freeze > requirements.txt
```

Anyone pulling the project can install all dependencies with:

```bash
pip install -r requirements.txt
```

---

# Installing New React Packages

Example:

```bash
npm install react-router-dom
```

The dependency is automatically added to:

```
frontend/package.json
```

After cloning the project, install all frontend dependencies with:

```bash
npm install
```

---

# Development Workflow

1. Pull the latest changes:

```bash
git pull
```

2. Activate the virtual environment.

3. Start the Django backend.

4. Start the React frontend.

5. Make your changes.

6. Commit and push:

```bash
git add .
git commit -m "Describe your changes"
git push
```

---

# Current Features

* Django backend
* React frontend
* Vite development server
* Responsive homepage
* Navigation bar
* Sidebar
* Ready for REST API integration

---

# Future Features

* User Authentication
* Interactive Map
* Tour Planning
* Tour Guide Booking
* Experiences Booking
* Points of Interest
* Restaurant & Shopping Listings
* Multi-language Support
* Admin Dashboard

---

# Authors

Digital Taibah Team

---

# License

This project is intended for educational and academic purposes.
