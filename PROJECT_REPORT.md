# E-Commerce Admin Panel — Project Report

> **Project Name:** Sunshine E-Commerce System  
> **Type:** Full-Stack Web Application  
> **Tech Stack:** FastAPI (Python) · React 19 · SQLite · SQLAlchemy · Tailwind CSS  
> **Submitted by:** *(Your Name)*  
> **Academic Year:** 3rd Year — Summer Project (2025–26)

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Objectives](#2-objectives)
3. [System Architecture](#3-system-architecture)
4. [Technology Stack](#4-technology-stack)
5. [Backend — E-Commerce REST API](#5-backend--e-commerce-rest-api)
   - 5.1 [Directory Structure](#51-directory-structure)
   - 5.2 [Database Design](#52-database-design)
   - 5.3 [API Endpoints](#53-api-endpoints)
   - 5.4 [Authentication & Security](#54-authentication--security)
   - 5.5 [Middleware & Rate Limiting](#55-middleware--rate-limiting)
6. [Frontend — Admin Panel (React)](#6-frontend--admin-panel-react)
   - 6.1 [Directory Structure](#61-directory-structure)
   - 6.2 [Pages & Components](#62-pages--components)
   - 6.3 [Routing & Auth Guard](#63-routing--auth-guard)
   - 6.4 [Design System](#64-design-system)
7. [Data Flow](#7-data-flow)
8. [Security Implementation](#8-security-implementation)
9. [Deployment Configuration](#9-deployment-configuration)
10. [Challenges & Solutions](#10-challenges--solutions)
11. [Key Learnings](#11-key-learnings)
12. [Future Scope](#12-future-scope)
13. [Conclusion](#13-conclusion)

---

## 1. Project Overview

This project is a **full-stack E-Commerce Admin Panel** called **"Sunshine"**, built as part of a summer practice and enrichment program. The system allows an administrator to manage an online store — handling products, customer orders, and registered users — through a clean, modern web interface backed by a robust REST API.

The project is split into two completely independent applications:

| Component | Technology | Port |
|---|---|---|
| `ecommerce-api` | Python + FastAPI | `8000` |
| `ecommerce-frontend` | React 19 + Vite | `5173` |

The **backend** exposes a RESTful API with JWT-based authentication, while the **frontend** is a Single-Page Application (SPA) that consumes those APIs and presents an admin dashboard.

---

## 2. Objectives

The core objectives of this project were:

- Build a production-quality **REST API** with proper authentication and authorization
- Implement **role-based access control** (Admin vs. Customer)
- Design a **relational database schema** for users, products, and orders
- Develop a **React SPA** admin dashboard connected to the API
- Apply **real-world security practices** (JWT tokens, bcrypt hashing, rate limiting)
- Prepare a **deployment configuration** for a Linux production server

---

## 3. System Architecture

The system follows a classic **Client-Server** architecture with a clear separation between the frontend and backend layers.

```
Browser (Admin User)
      |
      | React SPA (ecommerce-frontend)
      | Vite · React 19 · React Router · Tailwind CSS
      | Pages: Login, Dashboard, Products, Orders, Customers, Settings
      |
      | HTTP requests via Axios (Bearer Token Auth)
      |
      v
FastAPI Backend (ecommerce-api)
      |
      |-- /auth router
      |-- /users router
      |-- /products router
      |-- /orders router
      |
      | SQLAlchemy ORM Layer
      |
      v
SQLite Database (ecommerce.db)
      |
      |-- users
      |-- products
      |-- orders
      |-- order_items
```

**Key architectural decisions:**
- **Layered design** — routers > services > models — keeps business logic separate from route handling
- **Dependency injection** — FastAPI's `Depends()` system is used for DB sessions and auth
- **Stateless API** — JWT tokens mean the server holds no session state
- **Soft deletes** — Products are deactivated (`is_active=False`) rather than physically removed

---

## 4. Technology Stack

### Backend

| Library | Version | Purpose |
|---|---|---|
| `fastapi` | 0.115.0 | Web framework — async, type-safe REST API |
| `uvicorn[standard]` | 0.30.6 | ASGI server to run FastAPI |
| `sqlalchemy` | 2.0.35 | ORM for database interaction |
| `alembic` | 1.13.2 | Database migration tool |
| `pydantic[email]` | 2.9.2 | Data validation and schema definitions |
| `python-jose[cryptography]` | 3.3.0 | JWT token creation and verification |
| `passlib[bcrypt]` | 1.7.4 | Password hashing with bcrypt |
| `slowapi` | 0.1.9 | Rate limiting middleware |
| `python-dotenv` | 1.0.1 | Environment variable loading |

### Frontend

| Library | Version | Purpose |
|---|---|---|
| `react` | 19.2.6 | UI component library |
| `react-dom` | 19.2.6 | React DOM rendering |
| `react-router-dom` | 7.15.1 | Client-side page routing |
| `axios` | 1.16.1 | HTTP client for API calls |
| `vite` | 8.0.12 | Build tool and dev server |
| `tailwindcss` | 3.4.19 | Utility-first CSS framework |
| `@tailwindcss/forms` | 0.5.11 | Styled form elements |

### Infrastructure / Tooling

| Tool | Purpose |
|---|---|
| SQLite | Lightweight file-based relational database |
| Alembic | Database schema version control |
| Nginx | Reverse proxy for production |
| systemd | Process management on Linux |
| bash | Automated deployment script |

---

## 5. Backend — E-Commerce REST API

### 5.1 Directory Structure

```
ecommerce-api/
├── app/
│   ├── __init__.py
│   ├── main.py              <- FastAPI application entry point
│   ├── database.py          <- SQLAlchemy engine + session setup
│   │
│   ├── models/              <- SQLAlchemy ORM table definitions
│   │   ├── user.py
│   │   ├── product.py
│   │   └── order.py         <- Order + OrderItem models
│   │
│   ├── schemas/             <- Pydantic request/response schemas
│   │   ├── user.py
│   │   ├── product.py
│   │   └── order.py
│   │
│   ├── routers/             <- Route handler groups (FastAPI APIRouter)
│   │   ├── auth.py          <- /auth/register, /auth/login
│   │   ├── users.py         <- /users/me, /users/ (admin)
│   │   ├── products.py      <- /products CRUD
│   │   └── orders.py        <- /orders CRUD + status management
│   │
│   ├── services/            <- Business logic layer
│   │   ├── auth_service.py  <- User registration & authentication
│   │   └── order_service.py <- Order placement & cancellation
│   │
│   ├── middleware/
│   │   └── auth_middleware.py <- JWT validation FastAPI dependencies
│   │
│   └── utils/
│       ├── security.py      <- bcrypt + JWT helpers
│       └── limiter.py       <- SlowAPI limiter instance
│
├── alembic/                 <- Database migration scripts
├── data/                    <- SQLite database file storage
├── deploy/                  <- Production deployment configs
├── seed.py                  <- Script to populate sample data
├── requirements.txt
└── .env.example
```

### 5.2 Database Design

The database contains **4 tables** with the following Entity-Relationship structure:

```
users
---------------------------------------------
id              INTEGER  PK
email           STRING   UNIQUE, NOT NULL
hashed_password STRING   NOT NULL
full_name       STRING
is_active       BOOLEAN  DEFAULT true
role            STRING   DEFAULT 'customer'   <- 'customer' | 'admin'
created_at      DATETIME
updated_at      DATETIME
    |
    | 1 : N  (one user can have many orders)
    v
orders
---------------------------------------------
id              INTEGER  PK
user_id         INTEGER  FK -> users.id
total_price     FLOAT
status          STRING   <- pending | confirmed | shipped
                            delivered | cancelled
shipping_address STRING
created_at      DATETIME
updated_at      DATETIME
    |
    | 1 : N  (one order has many items)
    v
order_items
---------------------------------------------
id              INTEGER  PK
order_id        INTEGER  FK -> orders.id
product_id      INTEGER  FK -> products.id
quantity        INTEGER
unit_price      FLOAT    <- Price snapshot at time of order

products  (referenced by order_items)
---------------------------------------------
id              INTEGER  PK
name            STRING   NOT NULL
description     TEXT
price           FLOAT    NOT NULL
stock           INTEGER  DEFAULT 0
category        STRING
image_url       STRING
is_active       BOOLEAN  DEFAULT true   <- Soft delete flag
created_at      DATETIME
updated_at      DATETIME
```

**Notable design decisions:**
- `unit_price` in `order_items` stores a **price snapshot** — so if a product's price changes later, old order totals remain accurate.
- Products use **soft deletes** (`is_active = False`) so order history referencing deleted products is preserved.
- Cascade deletes are configured: deleting a `User` automatically removes their `Orders`, which removes their `OrderItems`.

### 5.3 API Endpoints

#### Authentication (`/auth`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/auth/register` | Public | Register a new user account. Rate limited: 5 req/min |
| `POST` | `/auth/login` | Public | Authenticate and receive a JWT token. Rate limited: 10 req/min |

#### Users (`/users`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/users/me` | Authenticated | Get own profile |
| `PUT` | `/users/me` | Authenticated | Update own name/email |
| `GET` | `/users/` | Admin only | List all users (paginated) |
| `GET` | `/users/{id}` | Admin only | Get specific user |
| `DELETE` | `/users/{id}` | Admin only | Delete a user (cannot self-delete) |

#### Products (`/products`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/products/` | Public | List active products (filter by category, search by name) |
| `GET` | `/products/{id}` | Public | Get single product |
| `POST` | `/products/` | Admin only | Create a new product |
| `PUT` | `/products/{id}` | Admin only | Update product fields |
| `DELETE` | `/products/{id}` | Admin only | Soft-delete a product |

#### Orders (`/orders`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/orders/` | Authenticated | Place a new order |
| `GET` | `/orders/my` | Authenticated | View own order history |
| `GET` | `/orders/{id}` | Authenticated | View specific order (customer sees own only) |
| `POST` | `/orders/{id}/cancel` | Authenticated | Cancel own pending/confirmed order |
| `GET` | `/orders/` | Admin only | List all orders (filter by status) |
| `PATCH` | `/orders/{id}/status` | Admin only | Update order status |

The API also ships with **auto-generated interactive documentation** at:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

### 5.4 Authentication & Security

The authentication system is built on industry-standard **JWT (JSON Web Tokens)**:

1. **Registration** — A new user submits email + password. The password is hashed with **bcrypt** (via `passlib`) before being stored. Duplicate email check is performed at both the application layer and caught at the database integrity constraint level.

2. **Login** — Email and password are verified. If valid, the server creates a **signed JWT** using `python-jose`, embedding the user's ID as the `sub` (subject) claim, with a configurable expiry (default 30 minutes).

3. **Protected routes** — The `get_current_user` dependency extracts the `Authorization: Bearer <token>` header from every incoming request, decodes and validates the JWT, then fetches and returns the `User` object from the database.

4. **Admin-only routes** — The `get_current_admin` dependency chains onto `get_current_user` and additionally checks `user.role == "admin"`. A `403 Forbidden` is returned if the role requirement is not met.

### 5.5 Middleware & Rate Limiting

Two middleware layers protect and monitor the API:

- **Request Logging Middleware** — A custom async middleware logs every request's HTTP method, path, response status code, and processing time in milliseconds.

- **Rate Limiting (SlowAPI)** — Specific sensitive endpoints are rate-limited per IP address:
  - `/auth/register` → max **5 requests/minute**
  - `/auth/login` → max **10 requests/minute**
  
  This defends against brute-force attacks.

- **CORS Middleware** — FastAPI's built-in `CORSMiddleware` allows the frontend to make cross-origin requests. The `.env` file specifies allowed origins for production.

---

## 6. Frontend — Admin Panel (React)

### 6.1 Directory Structure

```
ecommerce-frontend/
├── src/
│   ├── main.jsx          <- React 19 entry point
│   ├── App.jsx           <- Root component with router + auth guard
│   ├── Layout.jsx        <- Shared shell (sidebar + topbar)
│   │
│   ├── Login.jsx         <- /login  sign in page
│   ├── Signup.jsx        <- /signup registration page
│   ├── Dashboard.jsx     <- /dashboard stats overview
│   ├── Products.jsx      <- /products product table
│   ├── ProductForm.jsx   <- /products/new + /products/:id/edit
│   ├── Orders.jsx        <- /orders order table + status filter
│   ├── Customers.jsx     <- /customers user management table
│   ├── Settings.jsx      <- /settings profile update form
│   │
│   ├── App.css           <- Global overrides
│   └── index.css         <- Tailwind base directives
│
├── public/               <- Static assets
├── stitch_html/          <- Static HTML prototypes / design mockups
├── tailwind.config.js    <- Custom design token configuration
├── vite.config.js        <- Vite build tool config
└── package.json
```

### 6.2 Pages & Components

| Page | Route | Key Features |
|---|---|---|
| **Login** | `/login` | Email + password form, JWT stored in localStorage, error handling |
| **Signup** | `/signup` | Registration form with validation |
| **Dashboard** | `/dashboard` | KPI cards: total Products, Orders, Customers (fetched in parallel with Promise.all) |
| **Products** | `/products` | Product table with In Stock / Low Stock / Out of Stock badges, edit + delete actions with hover reveal |
| **ProductForm** | `/products/new`, `/products/:id/edit` | Shared form for creating or editing a product |
| **Orders** | `/orders` | Orders table with status filter tabs (All / Pending / Shipped / Delivered / Cancelled), inline status update |
| **Customers** | `/customers` | User table with role badges, delete with confirmation dialog |
| **Settings** | `/settings` | Profile update form with success/error feedback messages |

### 6.3 Routing & Auth Guard

Client-side routing is handled by **React Router v7**. A `ProtectedRoute` component wraps every admin page:

```jsx
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  if (!token) return <Navigate to="/login" replace />;
  return children;
};
```

If no JWT token is found in `localStorage`, the user is immediately redirected to `/login`. Upon successful login, the token is stored in `localStorage` and the user is redirected to `/products`.

The shared `Layout` component renders the persistent **sidebar navigation** and **top app bar** around the page content — avoiding repetition in every page component.

### 6.4 Design System

The frontend uses **Tailwind CSS v3** with a deeply customized theme implementing a **Material Design 3-inspired design token system**:

- **Color tokens** — Semantic color names like `primary`, `on-primary`, `surface-container`, `error-container`, `secondary-container` ensure colors can be changed globally.
- **Spacing tokens** — Custom spacing: `xs` (4px), `sm` (8px), `md` (16px), `lg` (24px), `xl` (32px) for consistent rhythm.
- **Typography** — Google Inter font throughout, with named type scales: `headline-xl`, `headline-lg`, `body-md`, `label-sm`, each specifying size, line-height, and font-weight.
- **Dark mode ready** — Config sets `darkMode: "class"`, meaning dark mode can be toggled by adding a `dark` class to the root element. Dark-specific styles are already written in many components.
- **Material Icons** — Google's `material-symbols-outlined` icon set is loaded via CDN.

---

## 7. Data Flow

### Flow 1 — Admin Login

```
1. Admin enters email + password on /login
2. React sends POST /auth/login to FastAPI
3. FastAPI auth_service verifies credentials:
   a. Queries DB for user by email
   b. bcrypt.verify(plain_password, hashed_password)
   c. Creates JWT: {"sub": "user_id", "exp": <timestamp>}
4. JWT returned to browser
5. Browser stores JWT in localStorage
6. React Router navigates to /products
```

### Flow 2 — Placing an Order (API-level)

```
1. Client sends POST /orders/ with Bearer token + order items list
2. get_current_user dependency validates JWT, retrieves User from DB
3. order_service.place_order() executes:
   a. For each item in the order:
      i.   Fetch Product from DB by product_id
      ii.  Check product.is_active == True
      iii. Check product.stock >= requested quantity
      iv.  Decrement product.stock by quantity
      v.   Create OrderItem with unit_price snapshot (product.price)
   b. Calculate total_price = sum(unit_price * quantity)
   c. Create Order record with status = "pending"
   d. db.commit() persists all changes atomically
4. Return created Order object with all items
```

### Flow 3 — Admin Updates Order Status

```
1. Admin clicks "Process" on /orders page
2. React sends PATCH /orders/{id}/status with { "status": "confirmed" }
3. get_current_admin dependency ensures user has admin role
4. Order fetched from DB, status updated
5. If cancelling: cancel_order() restores product stock for each item
6. db.commit() and updated order returned
7. React re-fetches orders list to reflect the change
```

---

## 8. Security Implementation

| Concern | Implementation |
|---|---|
| **Password storage** | bcrypt hashing via `passlib` — passwords are never stored in plaintext |
| **Authentication** | Stateless JWT (HS256 algorithm), 30-minute expiry |
| **Authorization** | Role-based: `customer` vs `admin`, enforced via FastAPI dependency chain |
| **Brute force protection** | SlowAPI rate limiting on login (10/min) and register (5/min) |
| **Input validation** | Pydantic schemas enforce types, max lengths, email format, min password length (8 chars), price > 0 |
| **CORS** | FastAPI CORS middleware restricts cross-origin requests to allowed origins |
| **Secret management** | All secrets loaded from `.env` file (never hardcoded), `.env` is in `.gitignore` |
| **Order security** | Customers can only view/cancel their own orders; admins can manage all |
| **Self-delete prevention** | API blocks admins from deleting their own account |
| **Race condition handling** | DB-level unique constraint + `IntegrityError` catch for duplicate email registration |

---

## 9. Deployment Configuration

The `deploy/` directory contains a production-ready setup for a Linux server (e.g., AWS EC2, DigitalOcean):

| File | Purpose |
|---|---|
| `deploy.sh` | Shell script: creates venv, installs packages, runs Alembic migrations, restarts systemd service, reloads Nginx |
| `ecommerce-api.service` | Systemd unit file — ensures the FastAPI server runs as a managed system service, auto-restarts on crash |
| `ecommerce-api.nginx` | Nginx config — reverse proxy that routes public port 80 traffic to internal Uvicorn server on port 8000 |

**Production traffic flow:**
```
Internet -> Nginx (port 80) -> Uvicorn/FastAPI (port 8000, internal)
                                        |
                                  SQLite database
```

---

## 10. Challenges & Solutions

| Challenge | Solution Applied |
|---|---|
| **Price history accuracy** | `order_items.unit_price` stores the product price at the time of order, so future price changes do not corrupt historical totals |
| **Concurrent registration race condition** | `register_user()` checks for duplicate email at app level, but also wraps `db.commit()` in a `try-except` to catch `IntegrityError` from the DB unique constraint |
| **Stock management consistency** | `place_order()` validates and decrements stock atomically within a single DB transaction. `cancel_order()` restores stock when an order is cancelled |
| **Soft deletes preserving order history** | Products use `is_active=False` instead of physical deletion, so existing order references remain valid |
| **CORS issues in development** | FastAPI's `CORSMiddleware` configured to allow requests from the frontend dev server (`localhost:5173`) |
| **Protected routes on frontend** | `ProtectedRoute` wrapper component checks `localStorage` for a JWT token on every render and redirects to `/login` if absent |

---

## 11. Key Learnings

### Backend & API Design
- **FastAPI framework** — Async route handlers, type-safe parameters, automatic OpenAPI documentation
- **RESTful API design** — Correct HTTP methods (GET, POST, PUT, PATCH, DELETE) and status codes (200, 201, 204, 400, 401, 403, 404)
- **ORM usage** — SQLAlchemy v2 ORM for database interaction without writing raw SQL queries
- **Database migrations** — Alembic for versioned, production-safe schema changes
- **Dependency injection** — FastAPI's `Depends()` system for reusable auth and DB session management
- **Layered architecture** — Separating route handlers (routers), business logic (services), data access (models), and validation (schemas)

### Security
- **JWT authentication flow** — Token creation, signing, decoding, and validation lifecycle
- **bcrypt password hashing** — Why plaintext storage is dangerous; what salted hashing achieves
- **Role-based access control (RBAC)** — Designing endpoints that behave differently based on user role
- **Rate limiting** — Protecting sensitive endpoints from automated brute-force attacks

### Frontend & React
- **React 19 patterns** — Functional components with hooks (`useState`, `useEffect`)
- **SPA routing** — React Router v7 with nested routes and programmatic navigation
- **API integration** — Axios for HTTP calls, handling loading/error states, `async/await` patterns
- **Component composition** — Layout component as a shell wrapper to avoid code duplication
- **Design systems** — Implementing a Material Design 3-inspired token system with Tailwind CSS

### DevOps & Tooling
- **Environment configuration** — `.env` files for secret management across development and production
- **Linux deployment** — systemd services, Nginx as reverse proxy
- **Deployment automation** — Bash scripting for repeatable, one-command deployments

---

## 12. Future Scope

| Feature | Description |
|---|---|
| **PostgreSQL migration** | Replace SQLite with PostgreSQL for production-grade concurrency and horizontal scaling |
| **Email verification** | Send confirmation email on registration via SMTP |
| **Payment integration** | Integrate Stripe or Razorpay for real payment processing |
| **Product image upload** | Allow file upload for product images stored on AWS S3 or Cloudinary |
| **Analytics dashboard** | Revenue charts and order trends using Recharts or Chart.js |
| **Full-text search** | PostgreSQL `tsvector` or Elasticsearch for advanced product search |
| **Docker containerization** | `Dockerfile` + `docker-compose.yml` for one-command local setup |
| **Automated testing** | Unit tests with `pytest` and `pytest-asyncio`; frontend tests with Vitest |
| **Refresh tokens** | Implement refresh token rotation for long-lived and secure sessions |
| **Real-time notifications** | WebSocket-based order status updates without page refresh |
| **Dark mode toggle** | UI switch to toggle dark mode (Tailwind `dark:` classes already in place) |

---

## 13. Conclusion

This project successfully demonstrates the end-to-end development of a full-stack e-commerce administration system. The **backend** delivers a well-structured, secure, and documented REST API using modern Python tooling (FastAPI, SQLAlchemy, Pydantic, python-jose). The **frontend** is a responsive React SPA with a polished, Material Design-inspired admin interface.

The separation of concerns throughout the codebase — models, schemas, services, routers — reflects real-world software engineering practices. The security-first approach (hashed passwords, JWT, rate limiting, RBAC) makes the system robust enough for actual deployment, which is further supported by the included Nginx and systemd configuration files.

This project served as a practical exercise in applying academic knowledge of web technologies, relational databases, and software design to build something production-quality — covering the full development lifecycle from database schema design, through API development, to frontend polish and deployment configuration.

---

## Appendix A — Project File Count Summary

| Component | Files | Approximate Lines of Code |
|---|---|---|
| API Models | 4 | ~130 |
| API Schemas | 4 | ~170 |
| API Routers | 4 | ~350 |
| API Services | 2 | ~170 |
| API Middleware and Utils | 3 | ~140 |
| API Config and Other | 5 | ~100 |
| **Backend Total** | **~22** | **~1,060** |
| Frontend Pages and Components | 10 | ~900 |
| Frontend Config and Styles | 5 | ~260 |
| **Frontend Total** | **~15** | **~1,160** |
| **Grand Total** | **~37** | **~2,220** |

---

## Appendix B — How to Run Locally

### Backend

```bash
cd summer_pep_project/sunshine/ecommerce-api

# Create virtual environment
python3 -m venv venv
source venv/bin/activate    # macOS / Linux
# venv\Scripts\activate     # Windows

# Install dependencies
pip install -r requirements.txt

# Create .env from example and set your SECRET_KEY
cp .env.example .env

# Seed the database with sample products
python seed.py

# Start the API server (with hot-reload)
uvicorn app.main:app --reload

# API available at:    http://127.0.0.1:8000
# Swagger docs at:     http://127.0.0.1:8000/docs
# ReDoc at:            http://127.0.0.1:8000/redoc
```

### Frontend

```bash
cd summer_pep_project/sunshine/ecommerce-frontend

# Install Node dependencies
npm install

# Start the Vite dev server
npm run dev

# App available at: http://localhost:5173
```

> **Note:** Ensure the backend API is running on port `8000` before launching the frontend. All API calls in the React app target `http://127.0.0.1:8000`.

---

*Report generated: May 2026 | Project: Sunshine E-Commerce System*
