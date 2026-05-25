#!/bin/bash
# E-Commerce API Deployment Script
# Run this script on your target server (e.g., AWS EC2)
# Usage: ./deploy.sh

set -e

echo "🚀 Starting E-Commerce API deployment..."

# 1. Update Code (Assuming Git is used)
# echo "📦 Pulling latest code..."
# git pull origin main

# 2. Setup Virtual Environment & Install Dependencies
echo "🐍 Setting up virtual environment..."
if [ ! -d "venv" ]; then
    python3 -m venv venv
fi
source venv/bin/activate
echo "📦 Installing requirements..."
pip install --upgrade pip
pip install -r requirements.txt

# 3. Apply Database Migrations
echo "🗄️ Applying database migrations..."
alembic upgrade head

# 4. Restart Systemd Service
echo "🔄 Restarting API service..."
sudo systemctl restart ecommerce-api

# 5. Reload Nginx (Optional, if Nginx config was updated)
echo "🌐 Reloading Nginx..."
sudo systemctl reload nginx

echo "✅ Deployment complete!"
