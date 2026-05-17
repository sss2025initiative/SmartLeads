# Smart Leads Dashboard

A full-stack Lead Management Dashboard built with the MERN stack (MongoDB, Express.js, React.js, Node.js) featuring TypeScript throughout, JWT authentication, role-based access control, advanced filtering, and a modern responsive UI.

![Tech Stack](https://img.shields.io/badge/React-18-blue?style=flat-square&logo=react)
![Tech Stack](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tech Stack](https://img.shields.io/badge/Node.js-20-green?style=flat-square&logo=node.js)
![Tech Stack](https://img.shields.io/badge/MongoDB-7-green?style=flat-square&logo=mongodb)
![Tech Stack](https://img.shields.io/badge/TailwindCSS-3-blue?style=flat-square&logo=tailwindcss)
![Tech Stack](https://img.shields.io/badge/Docker-Ready-blue?style=flat-square&logo=docker)

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [Docker Setup](#docker-setup)
- [API Documentation](#api-documentation)
- [Environment Variables](#environment-variables)

## Features

### Core Features
- ✅ **JWT Authentication** — Register, Login, Protected Routes
- ✅ **Role-Based Access Control** — Admin & Sales User roles
- ✅ **Lead CRUD Operations** — Create, Read, Update, Delete leads
- ✅ **Advanced Filtering** — Filter by Status, Source with multi-filter support
- ✅ **Debounced Search** — Search by name or email with 500ms debounce
- ✅ **Backend Pagination** — 10 records per page with skip/limit
- ✅ **CSV Export** — Export filtered leads as CSV file
- ✅ **Dark Mode** — System preference detection + manual toggle
- ✅ **Responsive Design** — Mobile-first, works on all screen sizes

### Technical Highlights
- ✅ Strict TypeScript throughout (frontend + backend)
- ✅ Proper interfaces & types (no `any`)
- ✅ Reusable component architecture
- ✅ Centralized error handling
- ✅ Request validation (express-validator)
- ✅ Clean folder structure (MVC pattern)
- ✅ Loading, Empty, and Error states
- ✅ Docker multi-stage builds

## Tech Stack

| Layer      | Technologies                                            |
|------------|---------------------------------------------------------|
| Frontend   | React 18, TypeScript, TailwindCSS 3, Vite, React Router |
| Backend    | Node.js, Express.js, TypeScript, Mongoose               |
| Database   | MongoDB 7                                               |
| Auth       | JWT, bcrypt                                             |
| DevOps     | Docker, Docker Compose                                  |
| UI         | Lucide Icons, React Hot Toast                           |

## Project Structure

```
smart-leads-dashboard/
├── docker-compose.yml
├── .env.example
├── README.md
│
├── server/                     # Backend API
│   ├── Dockerfile
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       ├── index.ts            # Express app entry point
│       ├── config/
│       │   └── db.ts           # MongoDB connection
│       ├── types/
│       │   └── index.ts        # All TypeScript interfaces & enums
│       ├── models/
│       │   ├── User.ts         # User model with password hashing
│       │   └── Lead.ts         # Lead model with indexes
│       ├── middleware/
│       │   ├── auth.ts         # JWT authentication middleware
│       │   ├── roleCheck.ts    # Role-based authorization
│       │   ├── validate.ts     # Request validation middleware
│       │   └── errorHandler.ts # Centralized error handler
│       ├── controllers/
│       │   ├── authController.ts
│       │   └── leadController.ts
│       ├── services/
│       │   ├── authService.ts  # Auth business logic
│       │   └── leadService.ts  # Lead business logic
│       ├── routes/
│       │   ├── authRoutes.ts
│       │   └── leadRoutes.ts
│       └── utils/
│           ├── ApiError.ts     # Custom error class
│           ├── ApiResponse.ts  # Standardized response helper
│           └── csvExport.ts    # CSV conversion utility
│
└── client/                     # Frontend React App
    ├── Dockerfile
    ├── package.json
    ├── tsconfig.json
    ├── vite.config.ts
    ├── tailwind.config.js
    ├── index.html
    └── src/
        ├── main.tsx
        ├── App.tsx             # Root with routing & providers
        ├── index.css           # Global styles + Tailwind
        ├── types/
        │   └── index.ts        # Frontend TypeScript types
        ├── contexts/
        │   ├── AuthContext.tsx  # Auth state management
        │   └── ThemeContext.tsx # Dark mode context
        ├── hooks/
        │   ├── useDebounce.ts  # Debounce hook
        │   └── useLeads.ts     # Leads data management hook
        ├── services/
        │   ├── api.ts          # Axios instance + interceptors
        │   ├── authService.ts  # Auth API calls
        │   └── leadService.ts  # Lead API calls
        ├── components/
        │   ├── common/         # Reusable UI components
        │   │   ├── Button.tsx
        │   │   ├── Input.tsx
        │   │   ├── Select.tsx
        │   │   ├── Modal.tsx
        │   │   ├── Pagination.tsx
        │   │   ├── LoadingSpinner.tsx
        │   │   ├── EmptyState.tsx
        │   │   └── ErrorState.tsx
        │   ├── layout/
        │   │   ├── Sidebar.tsx
        │   │   ├── Header.tsx
        │   │   └── DashboardLayout.tsx
        │   ├── auth/
        │   │   ├── LoginForm.tsx
        │   │   └── RegisterForm.tsx
        │   └── leads/
        │       ├── LeadFilters.tsx
        │       ├── LeadForm.tsx
        │       ├── LeadTable.tsx
        │       └── LeadDetails.tsx
        ├── pages/
        │   ├── LoginPage.tsx
        │   ├── RegisterPage.tsx
        │   ├── DashboardPage.tsx
        │   ├── LeadsPage.tsx
        │   └── NotFoundPage.tsx
        └── utils/
            ├── validators.ts   # Form validation utilities
            └── helpers.ts      # Helper functions
```

## Setup Instructions

### Prerequisites
- Node.js 18+ and npm
- MongoDB (local or Atlas)
- Git

### 1. Clone the Repository
```bash
git clone <repository-url>
cd smart-leads-dashboard
```

### 2. Setup Backend
```bash
cd server
npm install
```

Create a `.env` file in the `server/` directory:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/smart-leads-dashboard
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRES_IN=24h
CLIENT_URL=http://localhost:5173
```

Start the server:
```bash
npm run dev
```

### 3. Setup Frontend
```bash
cd client
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

## Docker Setup

### Using Docker Compose (Recommended)
```bash
# Build and start all services
docker-compose up --build

# Run in background
docker-compose up --build -d

# Stop services
docker-compose down
```

This starts:
- **MongoDB** on port `27017`
- **Backend API** on port `5000`
- **Frontend** on port `5173`

## API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

| Method | Endpoint          | Description         | Auth Required |
|--------|-------------------|---------------------|---------------|
| POST   | `/auth/register`  | Register new user   | No            |
| POST   | `/auth/login`     | Login user          | No            |
| GET    | `/auth/me`        | Get user profile    | Yes           |

#### Register
```json
POST /api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "admin"  // Optional: "admin" | "sales_user" (default)
}
```

#### Login
```json
POST /api/auth/login
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Lead Endpoints

| Method | Endpoint              | Description          | Auth Required |
|--------|-----------------------|----------------------|---------------|
| GET    | `/leads`              | List leads (paginated) | Yes         |
| GET    | `/leads/:id`          | Get single lead      | Yes           |
| POST   | `/leads`              | Create lead          | Yes           |
| PUT    | `/leads/:id`          | Update lead          | Yes           |
| DELETE | `/leads/:id`          | Delete lead          | Yes (Admin)   |
| GET    | `/leads/export/csv`   | Export leads as CSV  | Yes           |

#### Query Parameters (GET /leads)

| Param    | Type   | Description                                  |
|----------|--------|----------------------------------------------|
| status   | string | Filter by status: New, Contacted, Qualified, Lost |
| source   | string | Filter by source: Website, Instagram, Referral |
| search   | string | Search by name or email                      |
| sort     | string | Sort order: latest (default), oldest         |
| page     | number | Page number (default: 1)                     |
| limit    | number | Records per page (default: 10, max: 100)     |

#### Create Lead
```json
POST /api/leads
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "status": "New",
  "source": "Website"
}
```

### Response Format
All API responses follow this structure:
```json
{
  "success": true,
  "message": "Leads fetched successfully",
  "data": [...],
  "pagination": {
    "currentPage": 1,
    "totalPages": 5,
    "totalRecords": 47,
    "limit": 10,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    { "field": "email", "message": "Please provide a valid email" }
  ]
}
```

## Environment Variables

| Variable       | Description                  | Default                     |
|----------------|------------------------------|-----------------------------|
| NODE_ENV       | Environment mode             | development                 |
| PORT           | Server port                  | 5000                        |
| MONGODB_URI    | MongoDB connection string    | mongodb://localhost:27017/... |
| JWT_SECRET     | JWT signing secret           | (required)                  |
| JWT_EXPIRES_IN | Token expiration time        | 24h                         |
| CLIENT_URL     | Frontend URL (for CORS)      | http://localhost:5173        |

## Roles & Permissions

| Feature              | Admin | Sales User |
|----------------------|-------|------------|
| View all leads       | ✅    | Own only   |
| Create leads         | ✅    | ✅         |
| Edit leads           | ✅    | Own only   |
| Delete leads         | ✅    | ❌         |
| Export CSV            | ✅    | ✅         |
| View Dashboard       | ✅    | ✅         |

## Author

**Santosh Patel**

---

Built with ❤️ using the MERN Stack + TypeScript
# SmartLeads
# SmartLeads
