# Student Management System

A full-stack student directory for creating, searching, viewing, updating, and deleting student records.

## 🖼️ Features

- Create and edit student records with name, email, age, and course validation.
- Browse students in a paginated table and search by name.
- Prevent duplicate email addresses and show validation errors from the backend.
- Confirm before deleting a record and show clear success or error notifications.
- Use the same API through local development or the Docker Compose setup.

## 🧰 Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 18, Vite 5, Axios, plain CSS |
| Backend | Java 17, Spring Boot 3.2.5, Spring Web, Spring Data JPA, Jakarta Validation, Maven, Lombok |
| Database | PostgreSQL 14+; `students` table with `id`, `name`, `email`, `age`, and `course` columns |

## 📁 Folder structure

```text
student-management-system/
├── .gitignore
├── LICENSE
├── README.md
├── docker-compose.yml
├── backend/
│   ├── .dockerignore
│   ├── Dockerfile
│   ├── pom.xml
│   ├── postman/
│   │   └── StudentManagementAPI.postman_collection.json
│   └── src/
│       ├── main/
│       │   ├── java/com/example/studentmanagement/
│       │   │   ├── StudentManagementApplication.java
│       │   │   ├── config/CorsConfig.java
│       │   │   ├── controller/StudentController.java
│       │   │   ├── dto/
│       │   │   ├── entity/Student.java
│       │   │   ├── exception/
│       │   │   ├── repository/StudentRepository.java
│       │   │   └── service/
│       │   └── resources/application.yml
│       └── test/java/com/example/studentmanagement/
│           ├── controller/StudentControllerTest.java
│           └── service/StudentServiceImplTest.java
└── frontend/
    ├── .dockerignore
    ├── Dockerfile
    ├── nginx.conf
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── index.css
        ├── main.jsx
        ├── api/studentApi.js
        ├── components/
        └── pages/StudentPage.jsx
```

## ⚙️ Prerequisites

- Java 17
- Maven 3.8 or newer
- Node.js 18 or newer and npm
- PostgreSQL 14 or newer
- Docker Engine and Docker Compose plugin (optional, for the containerized setup)

## 🚀 Setup & Run (manual)

1. Start PostgreSQL, then create the database as a PostgreSQL user allowed to create databases:

   ```sql
   CREATE DATABASE student_db;
   ```

2. Check `backend/src/main/resources/application.yml`. Its local defaults are:

   ```yaml
   server:
     port: 8080
   spring:
     datasource:
       url: jdbc:postgresql://localhost:5432/student_db
       username: postgres
       password: postgres
     jpa:
       hibernate:
         ddl-auto: update
       show-sql: true
       open-in-view: false
       properties:
         hibernate:
           dialect: org.hibernate.dialect.PostgreSQLDialect
           format_sql: true
   ```

   Change the datasource URL or credentials there if your local PostgreSQL setup differs. Hibernate creates or updates the `students` table on startup.

3. Start the backend in one terminal:

   ```bash
   cd backend && mvn spring-boot:run
   ```

4. Install and start the frontend in a second terminal:

   ```bash
   cd frontend && npm install && npm run dev
   ```

5. Open [http://localhost:5173](http://localhost:5173).

## 🐳 Setup & Run (Docker)

From the project root, build the frontend and backend images and start the database and services:

```bash
docker compose up --build
```

Docker Compose creates the `student_db` database and persistent `pgdata` volume. The backend waits for PostgreSQL's health check, and the frontend's Nginx server proxies API requests to the backend service. Open [http://localhost:5173](http://localhost:5173). Stop the services with `Ctrl+C`; run `docker compose down` to remove the containers while keeping the database volume.

The backend image health check calls the paginated student endpoint, so it verifies that the application and database are responding. If you prefer Spring Actuator, add the optional `spring-boot-starter-actuator` dependency to `backend/pom.xml`, expose the `health` endpoint, and change the Docker health check to `/actuator/health`. Actuator is not required for this project.

## 📡 API Endpoints

All backend endpoints are under `/api/students`.

| Method | Path | Description | Sample Body |
| --- | --- | --- | --- |
| POST | `/api/students` | Create a student | `{"name":"Aarav Sharma","email":"aarav.sharma@example.com","age":20,"course":"Computer Science"}` |
| GET | `/api/students?page=0&size=10&sortBy=id&sortDir=asc` | List students with pagination and sorting | — |
| GET | `/api/students/{id}` | Get one student by ID | — |
| PUT | `/api/students/{id}` | Replace a student's details | `{"name":"Aarav Sharma","email":"aarav.sharma@example.com","age":21,"course":"Software Engineering"}` |
| DELETE | `/api/students/{id}` | Delete a student | — |
| GET | `/api/students/search?name=Aarav&page=0&size=10` | Search student names, case-insensitively | — |

Requests require a unique valid email, a name and course from 2–100 characters, and an age from 16–100. Successful create requests return `201 Created`; delete requests return `204 No Content`.

## 🧪 API testing

The following examples use the default backend address. Run the create request first and use its returned ID in the get, update, and delete requests. Run search before deleting the sample student.

Create:

```bash
curl -i -X POST http://localhost:8080/api/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Aarav Sharma","email":"aarav.sharma@example.com","age":20,"course":"Computer Science"}'
```

List:

```bash
curl "http://localhost:8080/api/students?page=0&size=10&sortBy=id&sortDir=asc"
```

Get by ID:

```bash
curl http://localhost:8080/api/students/1
```

Update:

```bash
curl -i -X PUT http://localhost:8080/api/students/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Aarav Sharma","email":"aarav.sharma@example.com","age":21,"course":"Software Engineering"}'
```

Search:

```bash
curl "http://localhost:8080/api/students/search?name=Aarav&page=0&size=10"
```

Delete:

```bash
curl -i -X DELETE http://localhost:8080/api/students/1
```

The Postman collection is at `backend/postman/StudentManagementAPI.postman_collection.json`. Import it into Postman and change the collection's `baseUrl` variable if the backend is running elsewhere.

## 🧪 Running tests

Run the service unit tests and controller MVC tests with:

```bash
cd backend && mvn test
```

The tests use JUnit 5, Mockito, Spring MockMvc, and AssertJ through `spring-boot-starter-test`.

## 🩺 Troubleshooting

- **CORS error:** For local development, check that `CorsConfig` allows the active Vite origin (`http://localhost:5173` by default, or `http://127.0.0.1:5174` when using the alternate port). The Docker frontend uses the Nginx proxy.
- **Database connection error:** Confirm PostgreSQL is running and that the URL, username, and password in `application.yml` match your local database. Docker Compose supplies its own datasource URL and credentials to the backend.
- **Port 8080 already in use:** Change `server.port` in `application.yml`, or stop the process using port 8080. If you change the backend port, update the Vite proxy target as well.
- **`relation students does not exist`:** Confirm `spring.jpa.hibernate.ddl-auto` is set to `update` and the application connected to the expected `student_db` database.
- **Docker frontend cannot reach the API:** Check that all Compose services are running and healthy. Nginx resolves the backend using the Compose service name `backend`.

## 📸 Screenshots

Replace these sample images with screenshots of your running app when available.

![Student directory screenshot placeholder](https://placehold.co/1200x675/png?text=Student+Directory+Screenshot)

![Student form screenshot placeholder](https://placehold.co/1200x675/png?text=Student+Form+Screenshot)

## 📄 License

This project is licensed under the MIT License. See [LICENSE](LICENSE).

## Quick commands

**Local run (two terminals):**

```bash
cd backend && mvn spring-boot:run
```

```bash
cd frontend && npm install && npm run dev
```

**Docker run:**

```bash
docker compose up --build
```

**Run tests:**

```bash
cd backend && mvn test
```
