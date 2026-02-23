# Task Management Application

A full-stack Task Management application built with Spring Boot (Java) backend and React (TypeScript) frontend. This application allows users to create, view, edit, delete, and manage tasks with features like filtering, sorting, and completion tracking.

## Project Overview

This project demonstrates a modern web application architecture with:
- **Backend**: Spring Boot 3.2.0 with Java 17
- **Frontend**: React 18 with TypeScript
- **Database**: H2 In-Memory Database
- **Build Tools**: Maven (Backend), Vite (Frontend)

## Features

### Backend Features
- RESTful API with proper HTTP status codes
- Task entity with validation (Title required, max 100 chars)
- CRUD operations for tasks
- Toggle task completion status
- Global exception handling
- Input validation
- Unit tests with JUnit and Mockito

### Frontend Features
- Single-Page Application (SPA) with React Router
- Task list view with filtering and sorting
- Create, edit, and delete tasks
- Toggle task completion from list view
- Task detail view
- Form validation with user-friendly error messages
- Responsive design
- Client-side filtering, sorting, and search
- Unit tests and E2E tests with Playwright

## Project Structure

```
task-management-app/
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/taskmanagement/
│   │   │   │   ├── entity/          # Task entity
│   │   │   │   ├── repository/      # Data access layer
│   │   │   │   ├── service/         # Business logic
│   │   │   │   ├── controller/      # REST API endpoints
│   │   │   │   ├── dto/             # Data Transfer Objects
│   │   │   │   └── exception/       # Exception handling
│   │   │   └── resources/
│   │   │       └── application.yml  # Configuration
│   │   └── test/                    # Unit tests
│   └── pom.xml
├── frontend/
│   ├── src/
│   │   ├── components/              # React components
│   │   ├── services/                # API service layer
│   │   ├── types/                   # TypeScript types
│   │   └── App.tsx                  # Main app component
│   ├── e2e/                         # E2E tests
│   └── package.json
└── README.md
```

## Prerequisites

- **Java 17** or higher
- **Maven 3.6+**
- **Node.js 18+** and npm
- **Git**

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Build the project:
   ```bash
   mvn clean install
   ```

3. Run the application:
   ```bash
   mvn spring-boot:run
   ```

   The backend will start on `http://localhost:8080`

4. Access H2 Console (optional):
   - Navigate to `http://localhost:8080/h2-console`
   - JDBC URL: `jdbc:h2:mem:taskdb`
   - Username: `sa`
   - Password: (leave empty)

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

   The frontend will start on `http://localhost:3000`

4. Run unit tests:
   ```bash
   npm test
   ```

5. Run E2E tests (requires backend to be running):
   ```bash
   npm run test:e2e
   ```

## API Endpoints

### Base URL: `http://localhost:8080/api/tasks`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/{id}` | Get task by ID |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/{id}` | Update a task |
| DELETE | `/api/tasks/{id}` | Delete a task |
| PATCH | `/api/tasks/{id}/toggle` | Toggle task completion status |

### Request/Response Examples

**Create Task:**
```json
POST /api/tasks
{
  "title": "Complete project",
  "description": "Finish the task management app",
  "isCompleted": false,
  "dueDate": "2024-12-31T23:59:59"
}
```

**Response:**
```json
{
  "id": 1,
  "title": "Complete project",
  "description": "Finish the task management app",
  "isCompleted": false,
  "dueDate": "2024-12-31T23:59:59"
}
```

## Architecture Decisions

### Backend Architecture
- **Layered Architecture**: Controller → Service → Repository pattern for separation of concerns
- **DTO Pattern**: Using DTOs to decouple API contracts from entity models
- **Exception Handling**: Global exception handler for consistent error responses
- **Validation**: Bean validation annotations for input validation
- **Database**: H2 in-memory database for simplicity and easy setup

### Frontend Architecture
- **Component-Based**: React functional components with hooks
- **Service Layer**: Centralized API communication through service classes
- **Routing**: React Router for client-side navigation
- **State Management**: Local component state with React hooks (useState, useEffect)
- **Type Safety**: TypeScript for type checking and better developer experience

### Design Patterns Used
- **Repository Pattern**: Data access abstraction in backend
- **Service Layer Pattern**: Business logic separation
- **DTO Pattern**: Data transfer objects for API communication
- **Exception Handling Pattern**: Centralized error handling

## Testing

### Backend Tests
- Unit tests for service layer using JUnit 5 and Mockito
- Tests cover: CRUD operations, error handling, and business logic

Run backend tests:
```bash
cd backend
mvn test
```

### Frontend Tests
- Unit tests for service layer using Vitest
- E2E tests using Playwright for user flow validation

Run frontend tests:
```bash
cd frontend
npm test              # Unit tests
npm run test:e2e      # E2E tests
```

## Assumptions and Trade-offs

### Assumptions
1. **In-memory Database**: Using H2 in-memory database for simplicity. Data is lost on application restart.
2. **No Authentication**: Application assumes no user authentication is required for this assessment.
3. **Single User**: Application is designed for single-user scenarios.
4. **Date Format**: Using ISO 8601 format for date/time handling.

### Trade-offs
1. **State Management**: Using local component state instead of Redux/Context API for simplicity, as the application is relatively small.
2. **No Backend Pagination**: Implemented client-side filtering/sorting for simplicity. In production, server-side pagination would be preferred.
3. **H2 Database**: Chosen for easy setup. Production would use PostgreSQL or MySQL.
4. **Error Handling**: Basic error handling implemented. Production would require more comprehensive error tracking and logging.

## Scalability Considerations

### Current Limitations
- In-memory database doesn't persist data
- No caching layer
- No pagination on backend
- Single-threaded request handling (Spring Boot default)

### Production Improvements
1. **Database**: Migrate to PostgreSQL with connection pooling
2. **Caching**: Implement Redis for frequently accessed data
3. **Pagination**: Add server-side pagination for large datasets
4. **Load Balancing**: Deploy multiple instances behind a load balancer
5. **CDN**: Use CDN for static frontend assets
6. **Monitoring**: Add application monitoring (e.g., Prometheus, Grafana)

## Security Considerations

### Current Implementation
- Input validation on both frontend and backend
- SQL injection prevention through JPA/Hibernate
- CORS configuration for frontend-backend communication

### Production Security Enhancements
1. **Authentication & Authorization**: Implement JWT-based authentication
2. **HTTPS**: Enforce HTTPS in production
3. **Rate Limiting**: Add rate limiting to prevent abuse
4. **Input Sanitization**: Additional XSS prevention measures
5. **Security Headers**: Add security headers (CSP, X-Frame-Options, etc.)
6. **API Security**: Implement API keys or OAuth2
7. **Data Encryption**: Encrypt sensitive data at rest and in transit

## Deployment Strategy

### Development
- Backend: Run locally with `mvn spring-boot:run`
- Frontend: Run locally with `npm run dev`

### Production Deployment Options

1. **Docker Deployment**:
   - Create Dockerfiles for both backend and frontend
   - Use docker-compose for orchestration
   - Deploy to cloud platforms (AWS, Azure, GCP)

2. **Cloud Platforms**:
   - **Backend**: Deploy to AWS Elastic Beanstalk, Heroku, or Azure App Service
   - **Frontend**: Deploy to Vercel, Netlify, or AWS S3 + CloudFront

3. **Kubernetes**:
   - Containerize both applications
   - Deploy to Kubernetes cluster
   - Use ingress for routing

## Future Enhancements

- User authentication and authorization
- Task categories and tags
- Task assignment to users
- File attachments
- Task comments and collaboration
- Email notifications for due dates
- Calendar view
- Task templates
- Export/import functionality

## License

This project is created for assessment purposes.

## Contact

For questions or issues, please refer to the repository or contact the development team.
