# E-Commerce API - Deployment Guide

This guide explains how to deploy the E-Commerce API to an Ubuntu Linux server (e.g., AWS EC2) using **Systemd**, **Gunicorn**, and **Nginx**.

## Prerequisites
- An Ubuntu 22.04+ Server (e.g., AWS EC2 instance)
- Domain name pointing to your server's IP address
- SSH access to the server

## 1. Initial Server Setup
Connect to your server and install the necessary system dependencies:
```bash
sudo apt update && sudo apt upgrade -y
sudo apt install python3-pip python3-venv nginx -y
```

## 2. Clone the Repository
Clone the project into `/var/www/`:
```bash
sudo mkdir -p /var/www/ecommerce-api
sudo chown -R ubuntu:ubuntu /var/www/ecommerce-api
cd /var/www/ecommerce-api
git clone <your-repo-url> .
```

## 3. Environment Configuration
Copy the example environment file and update the secrets:
```bash
cp .env.example .env
nano .env
```
*Note: Make sure to set a strong `SECRET_KEY` and update the `DATABASE_URL` if you are switching to PostgreSQL.*

## 4. Setup Systemd Service
Copy the provided systemd service file and enable it:
```bash
sudo cp deploy/ecommerce-api.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl start ecommerce-api
sudo systemctl enable ecommerce-api
```
Verify the service is running:
```bash
sudo systemctl status ecommerce-api
```

## 5. Setup Nginx Reverse Proxy
Copy the provided Nginx configuration block:
```bash
sudo cp deploy/ecommerce-api.nginx /etc/nginx/sites-available/ecommerce-api
sudo ln -s /etc/nginx/sites-available/ecommerce-api /etc/nginx/sites-enabled/
```
Test the Nginx configuration and reload:
```bash
sudo nginx -t
sudo systemctl restart nginx
```

## 6. Automating Deployments
Whenever you push new code to your repository, you can run the deployment script to pull the latest changes, run Alembic migrations, and restart the API:
```bash
./deploy/deploy.sh
```
