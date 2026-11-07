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
- **TypeScript Runner**: TSX (fast TypeScript execution)
- **Database (Atlas)**: Mongoose / MongoDB Atlas
- **Email Service**: Resend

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
│   │   ├── applications/      # App window views (Terminal, Finder, etc.)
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
│   │   ├── config/            # Environment & database configuration
│   │   ├── controllers/       # Route controllers (Health, Contact, etc.)
│   │   ├── middleware/        # Express middleware (CORS, error, 404)
│   │   ├── models/            # Mongoose schemas & data models
│   │   ├── routes/            # Express route definitions
│   │   ├── services/          # Business logic & email services
│   │   ├── validators/        # Request payload validators
│   │   └── server.ts          # Server entrypoint & lifecycle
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

1. Open a new terminal and navigate to the `backend/` directory:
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
   PORT=5001
   NODE_ENV=development
   CORS_ORIGIN=http://localhost:5173
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/portfolio?retryWrites=true&w=majority
   RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxx
   CONTACT_EMAIL_RECIPIENT=your-email@example.com
   ```

5. Start the backend development server:
   ```bash
   npm run dev
   ```
   The backend server will run on: `http://localhost:5001`

6. Verify the server health check endpoint:
   ```bash
   curl http://localhost:5001/api/health
   ```
   Expected response:
   ```json
   {
     "success": true,
     "message": "Backend server is healthy and operational",
     "data": {
       "status": "ok",
       "service": "pranav-portfolio-backend",
       "timestamp": "2026-11-07T17:51:44.043Z",
       "uptime": 9,
       "environment": "development"
     }
   }
   ```

7. Build backend for production:
   ```bash
   npm run build
   ```

8. Run production build:
   ```bash
   npm start
   ```

---

## 🔒 Security & Best Practices

- **Strict TypeScript**: Both frontend and backend compile with strict type-checking enabled (`strict: true`, `noImplicitAny: true`, etc.).
- **Zero Secret Leakage**: No database connection strings, credentials, or API keys are exposed to the client bundle.
- **Dynamic CORS**: The backend only accepts requests from origins specified in `CORS_ORIGIN`.
- **Decoupled Architecture**: Frontend and backend run and build independently.
- **Environment Driven**: API endpoints, ports, and database URIs are configured exclusively via environment variables without hardcoded production URLs.

