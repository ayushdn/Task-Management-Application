# Quick Start Guide

## Prerequisites Check
- Java 17: `java -version`
- Maven: `mvn -version`
- Node.js: `node -version` (should be 18+)
- npm: `npm -version`

## Quick Setup (5 minutes)

### 1. Start Backend
```bash
cd backend
mvn spring-boot:run
```
Wait for: "Started TaskManagementApplication"

### 2. Start Frontend (in a new terminal)
```bash
cd frontend
npm install
npm run dev
```

### 3. Open Browser
Navigate to: `http://localhost:3000`

## Verify Installation

### Backend Health Check
- Open: `http://localhost:8080/api/tasks`
- Should return: `[]` (empty array)

### Frontend Check
- Should see "Task List" page
- Click "Add New Task" to create a task

## Common Issues

**Backend won't start:**
- Check if port 8080 is available
- Verify Java 17 is installed: `java -version`

**Frontend won't start:**
- Delete `node_modules` and run `npm install` again
- Check if port 3000 is available

**API calls fail:**
- Ensure backend is running on port 8080
- Check browser console for CORS errors

## Next Steps
- Read the full [README.md](README.md) for detailed documentation
- Run tests: `mvn test` (backend) or `npm test` (frontend)
