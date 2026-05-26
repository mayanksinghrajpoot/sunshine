# 🌞 Sunshine E-Commerce Admin Panel

> A full-stack E-Commerce Admin Panel built as a **Summer Practice & Enrichment Project (2025–26)**
> **3rd Year · Computer Science & Engineering**

---

## 📌 Project Overview

**Sunshine** is a full-stack web application that allows an administrator to manage an online store — handling products, customer orders, and registered users — through a clean, modern web interface backed by a secure REST API.

The project is split into two independent applications that communicate over HTTP:

| Component | Technology | Port |
|-----------|-----------|------|
| `ecommerce-api` (Backend) | Python · FastAPI · SQLAlchemy · SQLite | `8000` |
| `ecommerce-frontend` (Frontend) | React 19 · Vite · React Router v7 · Tailwind CSS | `5173` |

---

## 🗂️ Repository Structure

```
summer_pep_project/
│
├── 📁 sunshine/
│   ├── 📁 ecommerce-api/          # FastAPI backend
│   └── 📁 ecommerce-frontend/     # React admin dashboard
│
├── 🐍 generate_ppt.py             # Auto-generates the project PPT
├── 🐍 generate_doc.py             # Auto-generates the project report (DOCX)
├── 📄 Sunshine_ECommerce_Presentation.pptx
├── 📄 Sunshine_ECommerce_Report.docx
└── 📄 README.md
```

---

## ⚙️ Tech Stack

### Backend (Python)
| Library | Version | Purpose |
|---------|---------|---------|
| `fastapi` | 0.115 | Web framework — async, type-safe REST API |
| `uvicorn` | 0.30 | ASGI server |
| `sqlalchemy` | 2.0 | ORM for database interaction |
| `alembic` | 1.13 | Database migration tool |
| `pydantic[email]` | 2.9 | Data validation & schema definitions |
| `python-jose` | 3.3 | JWT token creation and verification |
| `passlib[bcrypt]` | 1.7 | Secure password hashing |
| `slowapi` | 0.1.9 | Rate limiting middleware |
| `python-dotenv` | 1.0 | Environment variable loading |

### Frontend (React)
| Library | Version | Purpose |
|---------|---------|---------|
| `react` | 19.2 | UI component library |
| `react-router-dom` | 7.15 | Client-side SPA routing |
| `axios` | 1.16 | HTTP client for API calls |
| `vite` | 8.0 | Build tool and dev server |
| `tailwindcss` | 3.4 | Utility-first CSS framework |

---

## 🏗️ System Architecture

```
┌──────────────────────────────────────────┐
│          BROWSER  (Admin User)           │
│  React 19 SPA · Vite · React Router v7  │
│  Pages: Login · Dashboard · Products    │
│         Orders · Customers · Settings   │
│               │  HTTP (Axios)           │
│               │  Bearer Token Auth      │
├───────────────┼──────────────────────────┤
│    FastAPI Backend  (Port 8000)         │
│  /auth · /users · /products · /orders  │
│  JWT Middleware · Rate Limiter · CORS   │
│               │  SQLAlchemy ORM         │
├───────────────┼──────────────────────────┤
│     SQLite Database (ecommerce.db)      │
│  users · products · orders · order_items│
└──────────────────────────────────────────┘
```

---

## 🚀 How to Run Locally

### 1. Backend

```bash
cd sunshine/ecommerce-api

# Create virtual environment
python -m venv venv
source venv/bin/activate        # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set up environment variables
cp .env.example .env            # Fill in your values

# Run database migrations
alembic upgrade head

# Start the server
uvicorn app.main:app --reload --port 8000
```

API will be live at: `http://localhost:8000`
Interactive docs at: `http://localhost:8000/docs`

---

### 2. Frontend

```bash
cd sunshine/ecommerce-frontend

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Admin dashboard at: `http://localhost:5173`

---

### 3. Generate Project Report & Presentation

```bash
# Install required Python libraries first
pip install python-pptx python-docx

# Generate PowerPoint presentation
python generate_ppt.py

# Generate Word report
python generate_doc.py
```

---

## 🔐 Security Features

| Feature | Implementation |
|---------|---------------|
| Password Hashing | `bcrypt` via `passlib` — never stored in plaintext |
| Authentication | Stateless JWT (HS256), 30-minute expiry |
| Authorization | Role-based access control (customer vs admin) |
| Rate Limiting | Login: 10 req/min · Register: 5 req/min per IP |
| Input Validation | Pydantic schemas — email format, min password 8 chars |
| Secret Management | All secrets in `.env` (never hardcoded, in `.gitignore`) |

---

## 📱 Admin Panel Pages

| Page | Route | Description |
|------|-------|-------------|
| Login | `/login` | JWT auth — token stored in localStorage |
| Sign Up | `/signup` | Registration with validation |
| Dashboard | `/dashboard` | KPI cards — Products, Orders, Customers |
| Products | `/products` | CRUD with stock status badges |
| Product Form | `/products/new` · `/products/:id/edit` | Create / edit form |
| Orders | `/orders` | Status filter tabs + inline status update |
| Customers | `/customers` | User table with role badges |
| Settings | `/settings` | Profile update form |

---

## 🗄️ Database Schema

```
users ─────────────────────────────────────
  id, email (UNIQUE), hashed_password
  full_name, is_active, role, timestamps
        │ 1 : N
        ▼
orders ────────────────────────────────────
  id, user_id (FK), total_price
  status (pending|confirmed|shipped|delivered|cancelled)
  shipping_address, timestamps
        │ 1 : N
        ▼
order_items ───────────────────────────────
  id, order_id (FK), product_id (FK)
  quantity, unit_price  ← price snapshot at order time

products ──────────────────────────────────
  id, name, description, price, stock
  category, image_url, is_active (soft-delete)
```

---

## 🎓 Key Learnings

- FastAPI async routes, dependency injection, auto OpenAPI docs
- RESTful API design with correct HTTP methods and status codes
- JWT lifecycle — creation, signing, decoding, validation
- Role-based access control (RBAC) with `FastAPI Depends()`
- SQLAlchemy v2 ORM + Alembic database migrations
- React 19 hooks, SPA routing, Axios API integration
- Material Design 3 token system with Tailwind CSS
- Linux deployment: `systemd` services + Nginx reverse proxy

---

## 👨‍💻 Author

**Lambardaar**
3rd Year · Computer Science & Engineering
Summer Project 2025–26
