## MERN Stack Authentication & CRUD with MySQL

## Project Description

This project is a full-stack web application built using the MERN stack (MySQL, Express.js, React.js, Node.js). It provides secure user authentication and a dashboard with full CRUD (Create, Read, Update, Delete) functionality.

Users can register, log in, reset their password, and manage their personal items through an interactive dashboard.

---

## Tech Stack

### Frontend:

* React.js (Vite)
* React Router
* Axios
* Tailwind CSS

### Backend:

* Node.js
* Express.js
* MySQL (mysql2)
* JWT Authentication
* bcryptjs
* Nodemailer

---

## Database Setup

1. Install MySQL and start the server
2. Create database and tables using:

```bash
mysql -u root -p < database.sql
```

3. Verify tables:

```sql
SHOW TABLES;
```

---

## Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:

```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=mern_auth_db
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
```

Run backend:

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## API Endpoints

### Authentication:

* POST `/api/auth/register` → Register user
* POST `/api/auth/login` → Login user
* POST `/api/auth/forgot-password` → Send reset email
* POST `/api/auth/reset-password` → Reset password

### Dashboard (Protected):

* GET `/api/items` → Get all items
* POST `/api/items` → Create item
* PUT `/api/items/:id` → Update item
* DELETE `/api/items/:id` → Delete item

---

## Screenshots

* Login Page
* Register Page
* Dashboard
* CRUD Operations
* MySQL Database Tables

(Add screenshots inside `/screenshots` folder)

---

## Project Structure

```
mern-mysql-auth-crud/
│-- backend/
│-- frontend/
│-- database.sql
│-- README.md
```

---

## Features

* User Authentication (JWT)
* Password Hashing (bcrypt)
* Password Reset via Email
* Protected Routes
* Full CRUD Operations
* MySQL Database Integration
* Responsive UI with Tailwind CSS

---

## Security Measures

* Passwords are hashed using bcrypt
* JWT-based authentication
* Parameterized queries to prevent SQL Injection
* Environment variables for sensitive data

---

## Submission Details

* GitHub Repository (Public)
* Complete Source Code
* Database Schema (database.sql)
* Screenshots of working application

---

## Author
Sindhu

## Conclusion
This project demonstrates a complete full-stack application with authentication, database integration, and modern UI.