"""
Order service — business logic for order processing.
"""

from sqlalchemy.orm import Session
from fastapi import HTTPException, status

from app.models.order import Order, OrderItem
from app.models.product import Product
from app.schemas.order import OrderCreate


def place_order(db: Session, user_id: int, order_data: OrderCreate) -> Order:
    """
    Place a new order.

    1. Validates that each product exists and has sufficient stock.
    2. Snapshots the current price into unit_price.
    3. Decrements product stock.
    4. Calculates total_price from all items.
    5. Creates the Order + OrderItem records.

    Returns the created Order (with items relationship loaded).
    """
    order_items: list[OrderItem] = []
    total_price = 0.0

    for item_data in order_data.items:
        product = db.query(Product).filter(Product.id == item_data.product_id).first()
        if not product:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Product with id {item_data.product_id} not found",
            )
        if not product.is_active:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Product '{product.name}' is no longer available",
            )
        if product.stock < item_data.quantity:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Insufficient stock for '{product.name}'. "
                       f"Available: {product.stock}, Requested: {item_data.quantity}",
            )

        # Decrement stock
        product.stock -= item_data.quantity

        # Create order item with price snapshot
        order_item = OrderItem(
            product_id=product.id,
            quantity=item_data.quantity,
            unit_price=product.price,
        )
        order_items.append(order_item)
        total_price += product.price * item_data.quantity

    # Create the order
    new_order = Order(
        user_id=user_id,
        total_price=round(total_price, 2),
        status="pending",
        shipping_address=order_data.shipping_address,
        items=order_items,
    )
    db.add(new_order)
    db.commit()
    db.refresh(new_order)
    return new_order


def cancel_order(db: Session, order: Order) -> Order:
    """
    Cancel an order.

    - Only pending or confirmed orders can be cancelled.
    - Restores product stock for each item.
    """
    if order.status not in ("pending", "confirmed"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Cannot cancel an order with status '{order.status}'",
        )

    # Restore stock
    for item in order.items:
        product = db.query(Product).filter(Product.id == item.product_id).first()
        if product:
            product.stock += item.quantity

    order.status = "cancelled"
    db.commit()
    db.refresh(order)
    return order
