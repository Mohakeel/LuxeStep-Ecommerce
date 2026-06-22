# LuxeStep E-Commerce Website

A modern, full-stack e-commerce website for shoes and fashion accessories.

## Quick Start

### Backend
```bash
cd backend
npm install
npm start
```
Server runs on: http://localhost:5001

### Frontend
Open `frontend/index.html` in your browser or serve with a local server.
Website runs on: http://localhost:3000

## Admin Access

1. Register a user account
2. Run this SQL command to make the user admin:
```sql
INSERT INTO admins (user_id, role) VALUES (1, 'admin');
```
3. Login and access admin features through the Admin menu

## Features

- ✅ Product catalog with categories
- ✅ Shopping cart and checkout
- ✅ User authentication
- ✅ Admin product management
- ✅ Stock management
- ✅ Product reviews
- ✅ Responsive design

## Database

SQLite database located at: `backend/database/ecommerce.db`

Sample data is already loaded and ready to use.