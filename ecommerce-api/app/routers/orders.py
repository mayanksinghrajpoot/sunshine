"""
Orders router — order placement, history, and management.
"""

from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.models.order import Order
from app.schemas.order import (
    OrderCreate,
    OrderResponse,
    OrderUpdateStatus,
    OrderListResponse,
)
from app.middleware.auth_middleware import get_current_user, get_current_admin
from app.services.order_service import place_order, cancel_order

router = APIRouter(prefix="/orders", tags=["Orders"])


# ─── Customer Endpoints ───


@router.post("/", response_model=OrderResponse, status_code=201)
async def create_order(
    order_data: OrderCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """
    Place a new order. Requires authentication.

    - Validates product availability and stock.
    - Decrements stock and snapshots current prices.
    - Returns the created order with all items.
    """
    new_order = place_order(db, current_user.id, order_data)
    return new_order


@router.get("/my", response_model=OrderListResponse)
async def get_my_orders(
    skip: int = 0,
    limit: int = 20,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """
    Get the current user's order history. Supports pagination.
    """
    query = db.query(Order).filter(Order.user_id == current_user.id)
    total = query.count()
    orders = query.order_by(Order.created_at.desc()).offset(skip).limit(limit).all()
    return {"orders": orders, "total": total}


@router.get("/{order_id}", response_model=OrderResponse)
async def get_order(
    order_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """
    Get a specific order by ID.
    Customers can only view their own orders. Admins can view any order.
    """
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Order not found",
        )
    # Customers can only see their own orders
    if current_user.role != "admin" and order.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to view this order",
        )
    return order


@router.post("/{order_id}/cancel", response_model=OrderResponse)
async def cancel_my_order(
    order_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """
    Cancel an order (customer can cancel their own pending/confirmed orders).
    Restores product stock.
    """
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Order not found",
        )
    if order.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to cancel this order",
        )
    return cancel_order(db, order)


# ─── Admin Endpoints ───


@router.get("/", response_model=OrderListResponse)
async def list_all_orders(
    skip: int = 0,
    limit: int = 20,
    status_filter: Optional[str] = None,
    _admin: User = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    """
    List all orders (admin only). Supports filtering by status and pagination.
    """
    query = db.query(Order)
    if status_filter:
        query = query.filter(Order.status == status_filter)
    total = query.count()
    orders = query.order_by(Order.created_at.desc()).offset(skip).limit(limit).all()
    return {"orders": orders, "total": total}


@router.patch("/{order_id}/status", response_model=OrderResponse)
async def update_order_status(
    order_id: int,
    status_data: OrderUpdateStatus,
    _admin: User = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    """
    Update an order's status (admin only).
    Valid statuses: pending, confirmed, shipped, delivered, cancelled.
    """
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Order not found",
        )

    # If cancelling via admin, restore stock
    if status_data.status == "cancelled" and order.status not in ("cancelled",):
        cancel_order(db, order)
        return order

    order.status = status_data.status
    db.commit()
    db.refresh(order)
    return order
