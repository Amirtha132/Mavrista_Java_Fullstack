# Task 1: Task Manager Full Stack App

A task manager built with Spring Boot, React and MySQL.

## Features
- Add, view, edit and delete tasks
- Filter tasks by status
- Title validation
- Loading and error messages

## Requirements
JDK 17 or newer, Maven, Node.js and MySQL

## How to run
1. Create the database: `CREATE DATABASE taskdb;`
2. Backend (PowerShell):
   ```
   cd backend
   $env:DB_PASSWORD='your_mysql_password'
   mvn spring-boot:run
   ```
3. Frontend (new terminal):
   ```
   cd frontend
   npm install
   npm run dev
   ```
4. Open http://localhost:5173

## API
| Method | URL | Purpose |
|---|---|---|
| GET | /api/tasks | List tasks |
| POST | /api/tasks | Add a task |
| PUT | /api/tasks/{id} | Edit a task |
| DELETE | /api/tasks/{id} | Delete a task |