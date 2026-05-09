# 🛒 Élume — E-Commerce Full-Stack

A production-ready e-commerce platform with Stripe payments,
built with Next.js, Django REST Framework, PostgreSQL, and Docker.

## Stack

| Layer      | Technology                               |
|------------|------------------------------------------|
| Frontend   | Next.js 14, TypeScript, Tailwind CSS     |
| Backend    | Django 5, DRF, Python 3.12              |
| Database   | PostgreSQL (Railway)                     |
| Payments   | Stripe Checkout + Webhooks               |
| Auth       | JWT (SimpleJWT)                          |
| Deploy     | Vercel (frontend) + Railway (backend)    |
| CI/CD      | GitHub Actions                           |
| Container  | Docker + Docker Compose                  |

## Features

- 🛍️ Product catalog with filters, search, categories
- 💳 Real payments via Stripe Checkout
- 🔔 Webhook handling (auto-confirm orders)
- 🛒 Persistent cart (Zustand + localStorage)
- 🔐 JWT authentication (register / login)
- 📦 Order management + status tracking
- 👑 Django Admin panel for products/orders
- 📖 Auto-generated Swagger API docs
- 🚀 CI/CD via GitHub Actions (test → deploy)
- 🐳 Docker Compose for local development

## Run locally

```bash
git clone https://github.com/linaua/ecommerce.fullstack
cd ecommerce.fullstack

# Start PostgreSQL
docker-compose up postgres -d

# Backend
cd backend && cp .env.example .env
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver

# Frontend
cd frontend && npm install
npm run dev
```

## API Endpoints

| Method | Endpoint                          | Description         |
|--------|-----------------------------------|---------------------|
| POST   | /api/users/register/              | Register            |
| POST   | /api/users/login/                 | Login (JWT)         |
| GET    | /api/products/                    | List products       |
| GET    | /api/products/{slug}/             | Product detail      |
| GET    | /api/products/featured/           | Featured products   |
| GET    | /api/products/categories/         | Categories          |
| POST   | /api/orders/checkout/             | Create Stripe session|
| POST   | /api/orders/webhook/              | Stripe webhook      |
| GET    | /api/orders/                      | My orders           |