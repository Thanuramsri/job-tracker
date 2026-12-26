# Job Application Tracker
Full stack app to add, update, filter and delete job applications.

**Stack:** React (Vite), Java 17, Spring Boot, Spring Data JPA, MySQL

## Run
Needs JDK 17+, Maven, Node 20.19+ and MySQL.

Backend (port 8080). Set your MySQL password first:

    cd backend
    export DB_PASSWORD=yourpassword      # PowerShell: $env:DB_PASSWORD="yourpassword"
    mvn spring-boot:run

Frontend (port 5173), in a second terminal:

    cd frontend
    npm install
    npm run dev

## API
| Method | URL | Action |
|---|---|---|
| GET | /api/applications?status=APPLIED | list (status optional) |
| POST | /api/applications | create |
| PUT | /api/applications/{id} | update |
| DELETE | /api/applications/{id} | delete |
