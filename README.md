# Department Employee Management System

A Full Stack Web Application developed using Spring Boot, React.js, and MySQL to manage departments and employees efficiently.

## Project Overview

The Department Employee Management System is designed to simplify department and employee management through a user-friendly web interface.

Users can register, log in, manage departments, and perform employee management operations.

## Technologies Used

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- Spring Security
- REST APIs
- MySQL
- Maven

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- Vite

### Development Tools
- Eclipse IDE
- Visual Studio Code
- Postman
- MySQL Workbench
- Git and GitHub

## Features

### Authentication
- User Registration
- User Login
- Email and Password Authentication

### Department Management
- Add Department
- View All Departments
- Update Department
- Delete Department

### Employee Management
- Add Employee
- View All Employees
- Update Employee
- Delete Employee
- Assign Employees to Departments

### Dashboard
- Dashboard overview
- Department information
- Employee information

## Project Architecture

```text
Department-Employee-Management-System
│
├── departmentemployee
│   └── Spring Boot Backend
│
├── departmentemployee-frontend
│   └── React Frontend
│
└── screenshots
    └── Application Screenshots
```

## Database Configuration

Database: MySQL

Database Name: springdeptemp

Configure your database credentials in the backend `application.properties` file using environment variables.

## How to Run the Project

### 1. Clone the Repository

```bash
git clone https://github.com/ishaq9491/Department-Employee-Management-System.git
```

### 2. Run Backend

Open the backend folder:

```bash
cd departmentemployee
```

Configure MySQL credentials and database connection.

Run the Spring Boot application using Eclipse or:

```bash
mvn spring-boot:run
```

### 3. Run Frontend

Open another terminal:

```bash
cd departmentemployee-frontend
```

Install dependencies:

```bash
npm install
```

Start the React application:

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## Application Screenshots

### Login Page

![Login Page](screenshots/login.png)

### Registration Page

![Registration Page](screenshots/register.png)

### Dashboard

![Dashboard](screenshots/dashboard.png)

### Department Management

![Department Management](screenshots/departments.png)

### Employee Management

![Employee Management](screenshots/employees.png)

## Developer

Shaik Ishaq

GitHub: https://github.com/ishaq9491
