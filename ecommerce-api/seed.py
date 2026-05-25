import os
from sqlalchemy.orm import Session
from app.database import SessionLocal, engine, Base
from app.models.product import Product

# Ensure tables are created
Base.metadata.create_all(bind=engine)

def seed_products():
    db: Session = SessionLocal()
    try:
        # Check if we already have products
        if db.query(Product).count() > 0:
            print("Database already has products.")
            return

        products = [
            Product(
                name="Wireless Noise-Canceling Headphones",
                description="Premium over-ear headphones with active noise cancellation and 30-hour battery life.",
                price=299.99,
                stock=45,
                category="Electronics"
            ),
            Product(
                name="Ergonomic Office Chair",
                description="Adjustable mesh back office chair with lumbar support.",
                price=199.50,
                stock=12,
                category="Furniture"
            ),
            Product(
                name="Smart Home Security Camera",
                description="1080p HD indoor/outdoor security camera with night vision and two-way audio.",
                price=89.99,
                stock=100,
                category="Smart Home"
            ),
            Product(
                name="Mechanical Keyboard",
                description="RGB backlit mechanical gaming keyboard with tactile blue switches.",
                price=129.99,
                stock=5,
                category="Electronics"
            ),
            Product(
                name="Stainless Steel Water Bottle",
                description="Insulated water bottle that keeps drinks cold for 24 hours.",
                price=24.99,
                stock=0,
                category="Accessories"
            ),
            Product(
                name="Yoga Mat",
                description="Eco-friendly, non-slip exercise mat with carrying strap.",
                price=35.00,
                stock=8,
                category="Fitness"
            )
        ]

        db.add_all(products)
        db.commit()
        print(f"Successfully seeded {len(products)} products!")

    finally:
        db.close()

if __name__ == "__main__":
    seed_products()
