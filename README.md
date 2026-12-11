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
- **Database**: MongoDB Atlas + Mongoose ODM (Strict Schemas & Indexes)
- **Security & Middleware**: Helmet, CORS, Express-Rate-Limit, Morgan
- **TypeScript Runner**: TSX (fast TypeScript execution)
- **Architecture**: Modular REST API with controller, route, model, and middleware separation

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
│   │   ├── config/            # Environment (env.ts) & Database connection (database.ts)
│   │   ├── controllers/       # Route controllers (healthController.ts)
│   │   ├── middleware/        # Express middleware (errorHandler.ts, notFoundHandler.ts)
│   │   ├── models/            # Mongoose schemas & data models (ContactMessage.ts)
│   │   ├── routes/            # Versioned API routes (/api/health, /api/v1)
│   │   ├── services/          # Business logic (service layer)
│   │   ├── utils/             # Utilities (logger.ts, apiResponse.ts)
│   │   ├── app.ts             # Express app instance, security, CORS, & middleware
│   │   ├── server.ts          # Server entrypoint, process listener & graceful shutdown
│   │   └── test-db-integration.ts # Database & schema validation test suite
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
- **MongoDB Atlas**: Free M0 cluster or local MongoDB instance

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

### 2. Backend Setup & MongoDB Integration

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
   PORT=5001
   NODE_ENV=development
   FRONTEND_URL=http://localhost:5173
   CORS_ORIGIN=http://localhost:5173
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/portfolio_v2?retryWrites=true&w=majority
   DATABASE_NAME=portfolio_v2
   ```

5. Available Backend Scripts:
   - `npm run dev`: Starts the development server with live reload via TSX watch.
   - `npm run build`: Compiles TypeScript strictly into the `dist/` directory.
   - `npm start`: Executes the compiled production server (`node dist/server.js`).
   - `npm run test:db`: Runs the database connection and schema validation test suite.
   - `npm run test:email`: Runs the Resend email template, XSS escaping, and decoupled delivery test suite.

6. Start the backend development server:
   ```bash
   npm run dev
   ```
   The backend server will run on: `http://localhost:5001` (or `PORT` specified in `.env`).

---

## 🗄 MongoDB Atlas Setup & Configuration

### 1. Create a Free MongoDB Atlas Cluster
1. Sign up or log in to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a new shared cluster (M0 Free Tier).
3. Under **Database Access**, create a database user with `readWriteAnyDatabase` or scoped read/write permissions.
4. Under **Network Access**, add an IP Access entry:
   - For local development: Click **Add Current IP Address** or allow access from anywhere (`0.0.0.0/0` with secure password).
   - For production (e.g. Render): Add `0.0.0.0/0`.
5. Under **Database > Connect**, select **Drivers** (Node.js) and copy the connection string.
6. Replace `<username>` and `<password>` with your database user credentials in `backend/.env`.

### 2. Database Models

#### `ContactMessage` Schema
Defined in `backend/src/models/ContactMessage.ts`:
| Field | Type | Required | Constraints | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `String` | Yes | 2–80 characters, trimmed | Full name of the sender |
| `email` | `String` | Yes | Max 120 chars, lowercase, RFC 5322 regex | Sender email address |
| `subject` | `String` | Yes | 3–120 characters, trimmed | Subject line of message |
| `message` | `String` | Yes | 10–2000 characters, trimmed | Message content |
| `createdAt`| `Date` | Auto | Indexed (`{ createdAt: -1 }`) | Timestamp of creation |
| `updatedAt`| `Date` | Auto | Mongoose timestamps | Timestamp of last update |

### 3. Connection Troubleshooting
- **`querySrv ENOTFOUND`**: The cluster hostname in `MONGODB_URI` does not exist or has been paused/deleted in MongoDB Atlas. Check your cluster name in Atlas.
- **`MongoServerSelectionError` / `IP not whitelisted`**: Go to Atlas **Network Access**, ensure your current IP or `0.0.0.0/0` is active.
- **`MongoServerError: bad auth`**: Verify the username and password in the connection string. Special characters in passwords must be URL-encoded.
- **Graceful Degraded Mode**: If `MONGODB_URI` is missing or the cluster is temporarily unreachable, the backend boots up and marks the database as `disconnected`, allowing non-database endpoints (like health checks) to remain operational.

---

## 🔌 API Endpoints & Routes

| Method | Endpoint | Description | Rate Limited |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Primary health check returning status, database health, uptime, and timestamp | No (Bypassed) |
| `GET` | `/api/v1/health` | Version 1 health check endpoint with rate limit headers | Yes (100 req / 15m) |
| `POST`| `/api/v1/contact`| Contact message submission with validation & MongoDB persistence | Yes (5 req / 15m per IP) |
| `POST`| `/api/contact` | Alias to `/api/v1/contact` | Yes (5 req / 15m per IP) |
| `ALL` | `*` (invalid routes) | Standardized 404 JSON error response | Yes |

### Contact Message Submission (`POST /api/v1/contact`):

#### Request Body:
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "subject": "Internship Inquiry / Project Collaboration",
  "message": "Hi Pranav, I came across your portfolio and wanted to discuss an upcoming opportunity."
}
```

#### Success Response (`201 Created`):
```json
{
  "success": true,
  "message": "Your message has been sent successfully. Thank you for reaching out!",
  "data": {
    "id": "673f1d82f7c00192a0e4c192",
    "name": "Jane Doe",
    "email": "jane@example.com",
    "subject": "Internship Inquiry / Project Collaboration",
    "createdAt": "2026-11-21T15:40:00.000Z"
  }
}
```

#### Validation Error Response (`400 Bad Request`):
```json
{
  "success": false,
  "message": "Validation failed. Please correct the highlighted errors.",
  "errors": [
    "Full name must be at least 2 characters long",
    "Please enter a valid email address"
  ],
  "fieldErrors": {
    "name": "Full name must be at least 2 characters long",
    "email": "Please enter a valid email address"
  }
}
```

#### Rate Limit Response (`429 Too Many Requests`):
```json
{
  "success": false,
  "message": "Too many message submissions from this IP. Please wait 15 minutes before trying again."
}
```

#### Database Unavailable Response (`503 Service Unavailable`):
```json
{
  "success": false,
  "message": "Database service is currently unavailable. Please reach out directly via email or try again shortly."
}
```

### Health Check Response (`GET /api/health`):
```json
{
  "status": "healthy",
  "message": "Portfolio backend API is operational and connected to MongoDB Atlas",
  "timestamp": "2026-11-20T10:40:01.432Z",
  "environment": "development",
  "database": {
    "status": "connected",
    "connected": true,
    "name": "portfolio"
  },
  "uptime": 120,
  "service": "pranav-portfolio-backend",
  "version": "1.0.0"
}
```

*Note: If the database is disconnected, `status` returns `"degraded"`, `connected` returns `false`, and zero sensitive credentials are leaked.*

---

## 📧 Resend Email Integration & Setup Guide

The portfolio uses [Resend](https://resend.com) to provide automated email notifications when visitors submit messages through the macOS Contact application.

### 1. Create a Resend Account
1. Visit [Resend.com](https://resend.com) and create a free account.
2. Sign in to your dashboard.

### 2. Generate an API Key
1. In the Resend Dashboard, navigate to **API Keys** (`https://resend.com/api-keys`).
2. Click **Create API Key**.
3. Name your key (e.g., `Portfolio-Production` or `Portfolio-Dev`) and choose **Full Access** or **Sending Access**.
4. Copy the key (starts with `re_...`). **Never commit this key or share it in public channels.**

### 3. Configure Sender & Domain (Development Sandbox vs. Production)
- **Local Development / Testing Sandbox (Current Limitation):**
  - Resend provides a testing sender address `onboarding@resend.dev`.
  - Set `EMAIL_FROM="Portfolio <onboarding@resend.dev>"`.
  - **Important Sandbox Limitation:** While using `onboarding@resend.dev` (unverified custom domain), Resend **only delivers to the email address registered on your Resend account** (`CONTACT_EMAIL`). External visitor confirmation emails (`sendSenderConfirmation`) are rejected by Resend's sandbox policy and safely deferred (`confirmationSent: false` in the `201 Created` response) without interrupting MongoDB persistence or owner notifications.
- **Production (Custom Domain Requirement):**
  - To send owner notifications to any email **and** enable automated confirmation receipts for external visitors:
    1. In Resend, go to **Domains** $\rightarrow$ **Add Domain** (e.g. `yourdomain.com`).
    2. Add the required DNS records (**DKIM**, **SPF**) at your domain registrar and wait for verification.
    3. Update `EMAIL_FROM="Pranav Mathur <contact@yourdomain.com>"` in `backend/.env` and your production host (Render).

### 4. Environment Variables Configuration
Add the following to your `backend/.env` file:
```env
# Email Service Configuration
RESEND_API_KEY=re_your_api_key_here
CONTACT_EMAIL=your_email@example.com
EMAIL_FROM="Portfolio <onboarding@resend.dev>"
```

On deployment platforms (e.g., **Render** / **Railway**):
- Add `RESEND_API_KEY`, `CONTACT_EMAIL`, and `EMAIL_FROM` under Environment Variables.

### 5. Resend Troubleshooting & Decoupled Architecture
- **Graceful Degradation**: If `RESEND_API_KEY` is not set or empty, the backend logs that email dispatch is skipped and continues to save messages to MongoDB.
- **Delivery Resilience**: Email delivery failures (e.g. invalid key, quota, or unverified recipient) will **never** cause the contact form to fail. The contact submission reports success as long as MongoDB safely persists the record.
- **HTML Escaping**: All user-supplied inputs (`name`, `email`, `subject`, `message`) are strictly HTML-escaped before insertion into email templates to prevent XSS and tag injection.

---

## 🔒 Security & Best Practices

- **Strict TypeScript**: Both frontend and backend compile with strict type-checking enabled (`strict: true`, `noImplicitAny: true`, etc.).
- **Zero Credential Exposure**: MongoDB connection strings, Resend API keys, and sensitive tokens are strictly read from environment variables and never logged or serialized in responses.
- **Strict Payload Limits**: Request body size is capped at `50kb` (`express.json({ limit: '50kb' })`) to prevent memory exhaustion and Denial-of-Service attacks.
- **HTML Sanitization & Escaping**: All email templates pass dynamic inputs through entity escaping to block XSS and malicious HTML injections.
- **Schema-level Bounds**: All input fields have strict minimum and maximum lengths to prevent oversized payload attacks.
- **Security Headers (Helmet)**: Comprehensive CSP, frameguard, XSS protection, and referer policies.
- **Dynamic CORS**: Driven by `FRONTEND_URL` and `CORS_ORIGIN` environment variables with origin validation and preflight handling.
- **Rate Limiting**: Built-in protection against brute-force and spam with standard `RateLimit-*` headers (max 5 contact submissions / 15 min per IP).
- **Safe Error Masking**: In production environments, stack traces and internal errors are suppressed from API responses.
- **Request Logging**: Morgan HTTP logger for development tracing and production telemetry (without sensitive payload logging).
- **Graceful Shutdown**: Intercepts `SIGTERM` and `SIGINT` to close active HTTP connections and cleanly close Mongoose connections.
