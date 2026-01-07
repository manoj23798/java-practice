
# Full Stack Laptop Stock System

This repository contains a full-stack application for managing laptop inventory and sales.

## Project Structure
- **Backend** (`/`): Spring Boot + MySQL (Port 8081)
- **Frontend** (`/frontend`): React + Vite (Port 5173)

## Setup Instructions

### 1. Database
- Ensure MySQL is running.
- The application automatically creates necessary Stored Procedures on startup.
- Update `src/main/resources/application.properties` with your MySQL credentials.

### 2. Backend
```bash
# In the root directory
mvn spring-boot:run
```
Server runs at: `http://localhost:8081`

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```
App runs at: `http://localhost:5173`

## API Testing (Postman)
Import these collections to test the API:

- **Data Workflow (Recommended)**: [Sequential Test Suite](https://web.postman.co/workspace/My-Workspace~000d981c-58d0-4d07-8f5a-62622087d44d/collection/43872832-7d08ecc0-f9c4-43a0-a8f5-24d96bd362d4?action=share&source=copy-link&creator=43872832)
- **Standard Collection**: [Basic Endpoints](https://web.postman.co/workspace/My-Workspace~000d981c-58d0-4d07-8f5a-62622087d44d/collection/43872832-e3eb2f84-a9f6-4a7c-97cd-6286deacf8e9?action=share&source=copy-link&creator=43872832)
