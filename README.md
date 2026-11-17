# macOS-Inspired Developer Portfolio

A browser-based personal desktop environment inspired by modern macOS design principles, engineered for high performance, smooth window management, and interactive portfolio presentation.

---

## 🛠 Technology Stack

### Frontend
- **Framework**: React 19 + TypeScript (Strict Mode)
- **Bundler & Tooling**: Vite
- **Styling**: Tailwind CSS v4 (with custom macOS glassmorphism tokens)
- **Animations**: Framer Motion
- **Iconography**: Lucide React

### Backend
- **Runtime**: Node.js (v20+)
- **Framework**: Express.js + TypeScript (Strict Mode)
- **Security & Middleware**: Helmet, CORS, Express-Rate-Limit, Morgan
- **TypeScript Runner**: TSX (fast TypeScript execution)
- **Architecture**: Modular REST API with clean controller, route, and middleware separation

### Deployment Targets
- **Frontend**: Vercel
- **Backend**: Render

---

## 📁 Project Architecture

```
pranav-portfolio/
├── frontend/
│   ├── public/
│   │   ├── assets/
│   │   ├── icons/
│   │   └── wallpapers/
│   ├── src/
│   │   ├── applications/      # App window views (Terminal, Finder, Contact, Resume, etc.)
│   │   ├── components/        # Reusable UI primitives (Window, Dock, MenuBar)
│   │   ├── context/           # React context providers (Window Manager)
│   │   ├── data/              # Static content & portfolio metadata
│   │   ├── hooks/             # Custom React hooks (drag, focus, sound)
│   │   ├── services/          # API & external service integrations
│   │   ├── styles/            # Tailwind CSS & global styles
│   │   ├── types/             # Reusable TypeScript interfaces
│   │   ├── App.tsx            # Root application component
│   │   ├── main.tsx           # React DOM bootstrap
│   │   └── vite-env.d.ts      # Vite client environment types
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.app.json
│   ├── tsconfig.json
│   ├── tsconfig.node.json
│   └── vite.config.ts
│
├── backend/
│   ├── src/
│   │   ├── config/            # Environment & config loader (env.ts)
│   │   ├── controllers/       # Route controllers (healthController.ts)
│   │   ├── middleware/        # Express middleware (errorHandler.ts, notFoundHandler.ts)
│   │   ├── routes/            # Versioned API routes (/api/health, /api/v1)
│   │   ├── services/          # Business logic (service layer)
│   │   ├── utils/             # Utilities (logger.ts, apiResponse.ts)
│   │   ├── app.ts             # Express app instance, security, CORS, & middleware
│   │   └── server.ts          # Server entrypoint, process listener & graceful shutdown
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── tsconfig.json
│
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: v20.0.0 or higher (`node -v`)
- **npm**: v10.0.0 or higher (`npm -v`)

---

### 1. Frontend Setup

1. Open a terminal and navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create the environment configuration file:
   ```bash
   cp .env.example .env
   ```

4. Configure the environment variables in `frontend/.env`:
   ```env
   VITE_API_URL=http://localhost:5001/api
   ```

5. Start the Vite development server:
   ```bash
   npm run dev
   ```
   The frontend will be accessible at: `http://localhost:5173`

6. Build for production:
   ```bash
   npm run build
   ```

---

### 2. Backend Setup

1. Open a terminal and navigate to the `backend/` directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create the environment configuration file:
   ```bash
   cp .env.example .env
   ```

4. Configure the environment variables in `backend/.env`:
   ```env
   PORT=5000
   NODE_ENV=development
   FRONTEND_URL=http://localhost:5173
   CORS_ORIGIN=http://localhost:5173
   ```

5. Available Backend Scripts:
   - `npm run dev`: Starts the development server with live reload via TSX watch.
   - `npm run build`: Compiles TypeScript strictly into the `dist/` directory.
   - `npm start`: Executes the compiled production server (`node dist/server.js`).

6. Start the backend development server:
   ```bash
   npm run dev
   ```
   The backend server will run on: `http://localhost:5000` (or `PORT` specified in `.env`).

---

## 🔌 API Endpoints & Routes

| Method | Endpoint | Description | Rate Limited |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Primary health check returning status, uptime, and timestamp | No (Bypassed) |
| `GET` | `/api/v1/health` | Version 1 health check endpoint | Yes (100 req / 15m) |
| `ALL` | `*` (invalid routes) | Standardized 404 JSON error response | Yes |

### Health Check Response (`GET /api/health`):
```json
{
  "status": "healthy",
  "message": "Portfolio backend API is operational",
  "timestamp": "2026-11-17T17:31:01.262Z",
  "environment": "development",
  "uptime": 1875,
  "service": "pranav-portfolio-backend",
  "version": "1.0.0"
}
```

### Invalid Route Response (404 Not Found):
```json
{
  "success": false,
  "message": "Cannot GET /api/invalid-endpoint - Route not found",
  "error": {
    "message": "Cannot GET /api/invalid-endpoint - Route not found",
    "statusCode": 404
  },
  "timestamp": "2026-11-17T17:37:32.134Z"
}
```

---

## 🔒 Security & Best Practices

- **Strict TypeScript**: Both frontend and backend compile with strict type-checking enabled (`strict: true`, `noImplicitAny: true`, etc.).
- **Security Headers (Helmet)**: Comprehensive CSP, frameguard, XSS protection, and referer policies.
- **Dynamic CORS**: Driven by `FRONTEND_URL` and `CORS_ORIGIN` environment variables with origin validation and preflight handling.
- **Rate Limiting**: Built-in protection against brute-force and spam with standard `RateLimit-*` headers.
- **Request Logging**: Morgan HTTP logger for development tracing and production telemetry.
- **Graceful Shutdown**: Intercepts `SIGTERM` and `SIGINT` to close active HTTP connections cleanly with a 10s fallback watchdog.
- **Safe Error Handling**: Internal stack traces are suppressed in production mode (`NODE_ENV === 'production'`).
