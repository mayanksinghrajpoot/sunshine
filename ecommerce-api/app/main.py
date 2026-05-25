"""
E-Commerce REST API — FastAPI Application Entry Point
"""

import time
import logging
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from slowapi import _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded

from app.database import engine, Base
from app.routers import auth, users, products, orders
from app.utils.limiter import limiter
import app.models  # noqa: F401 — ensure all ORM models are loaded before create_all

# Configure basic logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Load environment variables
load_dotenv()

# Create all tables (will be replaced by Alembic migrations later)
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="E-Commerce REST API",
    description="A highly scalable and secure backend system for managing products, orders, and users.",
    version="1.0.0",
    contact={
        "name": "E-Commerce API Support",
        "email": "support@example.com",
    },
    docs_url="/docs",
    redoc_url="/redoc",
)

# ─── SlowAPI Rate Limiter Setup ───
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

# ─── CORS Middleware ───
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── Request Logging Middleware ───
@app.middleware("http")
async def log_requests(request: Request, call_next):
    start_time = time.time()
    response = await call_next(request)
    process_time = time.time() - start_time
    logger.info(f"{request.method} {request.url.path} - Status: {response.status_code} - {process_time:.4f}s")
    return response

# ─── Register Routers ───
app.include_router(auth.router)
app.include_router(users.router)
app.include_router(products.router)
app.include_router(orders.router)


@app.get("/", tags=["Health"])
async def root():
    """Health-check endpoint."""
    return {"status": "ok", "message": "E-Commerce API is running"}
