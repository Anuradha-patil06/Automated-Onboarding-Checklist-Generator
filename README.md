# 🚀 Automated Onboarding Checklist Generator

A web-based application designed to simplify the employee onboarding process by generating role-based onboarding checklists and helping manage onboarding tasks efficiently.

## 📌 Project Overview

The Automated Onboarding Checklist Generator helps organizations organize employee onboarding activities. Users can select an employee role and generate a suitable checklist containing the tasks required during the onboarding process.

The application provides task management features to edit, delete, and track the completion of onboarding tasks.

## ✨ Key Features

- **Role Selection:** Select an employee role for onboarding.
- **Automated Checklist Generation:** Generate onboarding tasks based on the selected role.
- **Task Management:** Manage onboarding checklist tasks.
- **Edit Tasks:** Modify existing onboarding tasks.
- **Delete Tasks:** Remove unwanted tasks using the Delete button.
- **Task Completion:** Mark onboarding tasks as completed.
- **User-Friendly Interface:** Simple and easy-to-use interface.

## 🆕 Latest Updates

The following improvements have been added:

- Added a Delete Task button to remove unwanted tasks.
- Added task editing functionality.
- Improved task completion functionality.
- Improved role selection and checklist management.
- Organized project files into separate frontend and backend folders.
- Added screenshots to demonstrate application functionality.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML | Web page structure |
| CSS | Styling and layout |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | Backend framework |
| MongoDB | Database |

## 📂 Project Structure

```text
Automated-Onboarding/
│
├── backend/
│   ├── config/
│   ├── data/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── index.html
│   ├── progress.html
│   ├── progress.js
│   └── script.js
│
├── screenshots/
│   ├── edited-task.png
│   ├── progess_dashboard.png
│   ├── role-selection.png
│   └── task_completion.png
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Anuradha-patil06/Automated-Onboarding-Checklist-Generator.git
```

### 2. Open the Project Folder

```bash
cd Automated-Onboarding-Checklist-Generator
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the backend folder using `.env.example` as a reference.

Add the required configuration values, such as your MongoDB connection string.

Do not upload your actual `.env` file or credentials to GitHub.

### 5. Start the Backend

Run the start script configured in `backend/package.json`.

### 6. Run the Frontend

Open `frontend/index.html` in your browser or use a local development server.

## 📸 Project Screenshots

### 1. Role Selection

![Role Selection](screenshots/role-selection.png)

### 2. Task Editing

![Task Editing](screenshots/edited-task.png)

### 3. Task Completion

![Task Completion](screenshots/task_completion.png)

### 4. Progress Dashboard

![Progress Dashboard](screenshots/progess_dashboard.png)

## 🔮 Future Enhancements

- Employee login and authentication.
- HR administration features.
- Email notifications and reminders.
- Improved onboarding reports.
- Additional task management features.

## 👩‍💻 Developer

Developed as a web development project to simplify and improve the employee onboarding process.

**GitHub Repository:**

https://github.com/Anuradha-patil06/Automated-Onboarding-Checklist-Generator
