# Contract Management Platform

A full-stack application for managing contract blueprints and contract lifecycle workflows.

## Setup Instructions

### Prerequisites
- Node.js 18 or higher
- npm

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

Backend runs on http://localhost:3001

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on http://localhost:5173

## Architecture Overview

### System Design

```
Frontend (React + TypeScript)
    |
    | REST API calls
    v
Backend (Express + TypeScript)
    |
    v
In-Memory Database
```

### Backend Layers

- Routes: Define API endpoints
- Controllers: Handle HTTP requests and responses
- Services: Business logic and data operations
- Models: Type definitions and database access

### Frontend Structure

- Pages: Route-level components
- Services: API communication layer
- Types: TypeScript interfaces

## Data Models

### Blueprint
- id: Unique identifier
- name: Blueprint name
- description: Optional description
- fields: Array of BlueprintField
- createdAt: Creation timestamp
- updatedAt: Last update timestamp

### BlueprintField
- id: Unique identifier
- blueprintId: Reference to parent blueprint
- type: TEXT, DATE, SIGNATURE, or CHECKBOX
- label: Field display name
- x, y: Position coordinates

### Contract
- id: Unique identifier
- name: Contract name
- blueprintId: Reference to blueprint
- blueprintName: Blueprint name for display
- status: Current lifecycle status
- fieldValues: Array of ContractFieldValue
- createdAt: Creation timestamp
- updatedAt: Last update timestamp

### ContractFieldValue
- id: Unique identifier
- contractId: Reference to parent contract
- blueprintFieldId: Reference to blueprint field
- fieldType: Field type from blueprint
- label: Field label
- value: User-entered value

## API Design

### Blueprint Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/blueprints | List all blueprints |
| GET | /api/blueprints/:id | Get blueprint by ID |
| POST | /api/blueprints | Create new blueprint |
| PUT | /api/blueprints/:id | Update blueprint |
| DELETE | /api/blueprints/:id | Delete blueprint |

### Contract Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/contracts | List contracts (filter: active, pending, signed) |
| GET | /api/contracts/:id | Get contract with allowed transitions |
| POST | /api/contracts | Create contract from blueprint |
| PUT | /api/contracts/:id/fields | Update contract field values |
| POST | /api/contracts/:id/transition | Change contract status |
| DELETE | /api/contracts/:id | Delete contract |

### Lifecycle Transitions

Valid state transitions enforced on backend:

```
CREATED -> APPROVED | REVOKED
APPROVED -> SENT
SENT -> SIGNED | REVOKED
SIGNED -> LOCKED
LOCKED -> (terminal state)
REVOKED -> (terminal state)
```

## Assumptions and Trade-offs

### Assumptions
- Single user system, no authentication required
- In-memory database acceptable for demonstration
- Field positions stored but layout rendering simplified
- Signature field accepts text input as placeholder

### Trade-offs
- Used in-memory storage instead of persistent database for simplicity
- No real signature capture implementation
- Minimal field validation on frontend
- No optimistic updates for API calls

### Future Improvements
- Add PostgreSQL or MongoDB for data persistence
- Implement user authentication and authorization
- Add real signature capture with canvas
- Implement field position-based visual layout
- Add contract versioning and audit trail

## Technologies Used

### Backend
- Node.js
- Express
- TypeScript
- UUID for ID generation

### Frontend
- React 18
- TypeScript
- React Router
- Vite

## Author

Vishal Kr Maurya

