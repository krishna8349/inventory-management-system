# Inventory & Order Management System

## Project Overview

This is a full-stack Inventory & Order Management System built using:

* React (Frontend)
* Flask (Backend)
* PostgreSQL (Database)
* Docker
* Docker Compose

The application allows businesses to manage:

* Products
* Customers
* Orders
* Inventory Tracking

---

## Features

### Product Management

* Create Product
* View Products
* Delete Product
* Unique SKU Validation
* Inventory Quantity Management

### Customer Management

* Create Customer
* View Customers
* Delete Customer
* Unique Email Validation

### Order Management

* Create Orders
* View Orders
* Inventory Deduction on Order Creation
* Automatic Total Amount Calculation
* Insufficient Stock Validation

### Dashboard

* Total Products
* Total Customers
* Total Orders
* Low Stock Products

---

## Tech Stack

### Frontend

* React
* React Router DOM
* Axios
* Vite

### Backend

* Python
* Flask
* Flask SQLAlchemy
* Flask CORS

### Database

* PostgreSQL

### Containerization

* Docker
* Docker Compose

---

## Project Structure

```text
inventory-management-system/

├── backend/
│   ├── app.py
│   ├── database.py
│   ├── models.py
│   ├── requirements.txt
│   ├── Dockerfile
│   └── routes/
│       ├── products.py
│       ├── customers.py
│       └── orders.py
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   ├── package.json
│   └── Dockerfile
│
├── docker-compose.yml
├── .env
└── README.md
```

---

## API Endpoints

### Products

| Method | Endpoint       | Description       |
| ------ | -------------- | ----------------- |
| POST   | /products      | Create Product    |
| GET    | /products      | Get All Products  |
| GET    | /products/{id} | Get Product By ID |
| PUT    | /products/{id} | Update Product    |
| DELETE | /products/{id} | Delete Product    |

### Customers

| Method | Endpoint        | Description        |
| ------ | --------------- | ------------------ |
| POST   | /customers      | Create Customer    |
| GET    | /customers      | Get All Customers  |
| GET    | /customers/{id} | Get Customer By ID |
| DELETE | /customers/{id} | Delete Customer    |

### Orders

| Method | Endpoint     | Description     |
| ------ | ------------ | --------------- |
| POST   | /orders      | Create Order    |
| GET    | /orders      | Get All Orders  |
| GET    | /orders/{id} | Get Order By ID |
| DELETE | /orders/{id} | Delete Order    |

### Dashboard

| Method | Endpoint   |
| ------ | ---------- |
| GET    | /dashboard |

---

## Business Rules

* Product SKU must be unique.
* Customer email must be unique.
* Product quantity cannot be negative.
* Orders cannot be created when stock is insufficient.
* Inventory is automatically updated when an order is created.
* Order total amount is calculated automatically.
* All APIs perform validation and error handling.

---

## Environment Variables

### Backend

Create a `.env` file inside backend directory.

```env
DATABASE_URL=postgresql://postgres:postgres@db:5432/inventory_db
```

---

## Docker Setup

### Build and Start Containers

Run from project root directory:

```bash
docker compose up --build
```

### Stop Containers

```bash
docker compose down
```

---

## Local URLs

### Frontend

```text
http://localhost:5173
```

### Backend

```text
http://localhost:5001
```

### PostgreSQL

```text
localhost:5432
```

---

## Deployment

### Frontend

Deploy using:

* Vercel
* Netlify

### Backend

Deploy using:

* Render
* Railway
* Fly.io

---

## Sample Order Flow

1. Create Customer
2. Create Product
3. Create Order
4. Inventory Quantity Decreases Automatically
5. Dashboard Updates Counts

---

## Author

Krishnapal Singh Sisodiya

Backend Engineer | Python Developer

Experience: 3+ Years


GitHub Repository

https://github.com/krishna8349/inventory-management-system

Docker Hub Image

https://hub.docker.com/r/krishnapal/inventory-backend

Backend URL

https://inventory-management-system-9jxm.onrender.com/

Frontend URL

https://inventory-management-system-liard-sigma.vercel.app/