"""
Order Pydantic schemas (request / response).
"""

from datetime import datetime
from typing import Optional

from pydantic import BaseModel, Field


# ─── Nested Schemas ───


class OrderItemCreate(BaseModel):
    """Schema for an item within a new order."""
    product_id: int
    quantity: int = Field(..., ge=1)


class OrderItemResponse(BaseModel):
    """Schema for returning an order item."""
    id: int
    product_id: int
    quantity: int
    unit_price: float

    model_config = {"from_attributes": True}


# ─── Request Schemas ───


class OrderCreate(BaseModel):
    """Schema for placing a new order."""
    items: list[OrderItemCreate] = Field(..., min_length=1)
    shipping_address: Optional[str] = Field(None, max_length=500)


class OrderUpdateStatus(BaseModel):
    """Schema for updating order status (admin action)."""
    status: str = Field(
        ...,
        pattern="^(pending|confirmed|shipped|delivered|cancelled)$",
        description="One of: pending, confirmed, shipped, delivered, cancelled",
    )


# ─── Response Schemas ───


class OrderResponse(BaseModel):
    """Schema for returning order data."""
    id: int
    user_id: int
    total_price: float
    status: str
    shipping_address: Optional[str] = None
    items: list[OrderItemResponse] = []
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class OrderListResponse(BaseModel):
    """Schema for paginated order list."""
    orders: list[OrderResponse]
    total: int
