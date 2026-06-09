# 📝 To-Do List API Management System

A simple and interactive task management web application built using **Node.js**, **Express.js**, and **SQLite3**.

This project helps users manage their daily tasks efficiently by providing complete CRUD operations through REST APIs and a clean web interface.

The system includes:

✅ Create New Tasks
✅ View All Tasks
✅ Update Task Status
✅ Delete Tasks
✅ SQLite Database Integration
✅ Interactive User Interface

---

# 📌 Project Overview

The To-Do List API Management System is a task management web application that allows users to add, update, view, and delete daily tasks.

The application stores task information in a SQLite database and provides RESTful APIs for managing tasks.

This project was developed as a personal project to gain hands-on experience in backend development and understand how REST APIs, databases, and frontend-backend integration work together in a real-world application.

The primary goal of this project is to strengthen practical skills in Node.js, Express.js, SQLite, CRUD operations, and API development while building a functional task management system.

---

# 🚀 Features

## 📋 Task Management

* Add new tasks
* View all tasks
* Mark tasks as completed
* Undo completed tasks
* Delete tasks permanently

## 🔄 REST API Support

### GET Request

Fetch all available tasks.

### POST Request

Create a new task.

### PUT Request

Update task details or completion status.

### DELETE Request

Remove a task from the database.

## 💾 Database Integration

* SQLite database support
* Automatic table creation
* Persistent task storage

---

# 🛠️ Technologies Used

| Technology | Purpose                     |
| ---------- | --------------------------- |
| Node.js    | Backend Runtime Environment |
| Express.js | Web Application Framework   |
| SQLite3    | Database Management         |
| JavaScript | Application Logic           |
| HTML       | User Interface Structure    |
| CSS        | User Interface Styling      |

---

# 📂 Project Structure

```bash
Todo-List-App/
│
├── node_modules/
├── .gitignore
├── app.js
├── package.json
├── package-lock.json
├── README.md
└── todos.db
```

> Note: In this project, the frontend (HTML, CSS, and JavaScript) is embedded directly inside the `app.js` file using Express.js `res.send()`. This keeps the project simple and self-contained. In larger applications, frontend files are usually separated into dedicated folders for better maintainability.

---

# ⚙️ Installation Guide

## 1️⃣ Clone Repository

```bash
git clone https://github.com/coder-anjaligupta/to-do-list-api.git
```

## 2️⃣ Open Project Folder

```bash
cd Todo-List-App
```

## 3️⃣ Install Required Packages

```bash
npm install
```

Required packages:

```bash
npm install express sqlite3
```

## 4️⃣ Run Application

```bash
node app.js
```

Server will start on:

```bash
http://localhost:5000
```

---

# ▶️ How the System Works

1. User opens the application in a browser.
2. User enters a task in the input field.
3. Task is stored in the SQLite database.
4. All tasks are displayed dynamically.
5. User can:

   * Mark a task as completed
   * Undo a completed task
   * Delete a task
6. Changes are instantly reflected in the task list.

---

# 📊 API Endpoints

## Get All Tasks

```http
GET /api/todos
```

### Response

```json
[
  {
    "id": 1,
    "task": "Complete Assignment",
    "completed": 0
  }
]
```

---

## Add New Task

```http
POST /api/todos
```

### Request Body

```json
{
  "task": "Learn Express.js"
}
```

### Response

```json
{
  "id": 2,
  "task": "Learn Express.js",
  "completed": 0
}
```

---

## Update Task

```http
PUT /api/todos/:id
```

### Request Body

```json
{
  "completed": 1
}
```

### Response

```json
{
  "message": "Update successful"
}
```

---

## Delete Task

```http
DELETE /api/todos/:id
```

### Response

```json
{
  "message": "Task deleted successfully"
}
```

---

# 🗄️ Database Information

SQLite database is used for storing task records.

### Database Table

```sql
CREATE TABLE todos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  task TEXT NOT NULL,
  completed INTEGER DEFAULT 0
);
```

### Table Fields

| Field     | Type    | Description                              |
| --------- | ------- | ---------------------------------------- |
| id        | INTEGER | Unique Task ID                           |
| task      | TEXT    | Task Description                         |
| completed | INTEGER | Task Status (0 = Pending, 1 = Completed) |

---

# 🎨 User Interface

The application includes:

* Dark Theme Design
* Responsive Layout
* Interactive Buttons
* Dynamic Task Loading
* Task Completion Highlighting
* Clean and Modern User Experience

---

# 📸 Application Preview

## 📝 Task Dashboard

* Add New Task
* View Task List
* Mark Tasks as Completed
* Undo Completed Tasks
* Delete Tasks

## 📊 Backend Functionality

* CRUD Operations
* SQLite Database Storage
* RESTful API Endpoints
* Dynamic Data Handling

---

# 📌 Future Improvements

* User Authentication System
* Task Categories and Labels
* Due Date & Reminder Feature
* Search and Filter Functionality
* Task Priority Levels
* Cloud Database Integration
* JWT Authentication
* Responsive Mobile Design
* Drag-and-Drop Task Management
* Multi-User Support
* Dashboard Analytics

---

# 🔒 Security Considerations

* Input validation for empty tasks
* SQL parameterized queries to prevent SQL Injection
* Proper HTTP status code handling
* Error handling for database operations

---

# ⚠️ Disclaimer

This project is developed for:

* Personal Learning
* Skill Development
* Backend Development Practice
* REST API Development Experience
* Hands-on Experience with Database Integration
* Portfolio Showcase

This application was created as a personal project to improve practical development skills and gain real-world experience with Node.js, Express.js, SQLite, CRUD operations, and full-stack web development.

---

# 👨‍💻 Author

Developed By: Anjali Gupta

Technology Stack: Node.js, Express.js, SQLite3, HTML, CSS, JavaScript

