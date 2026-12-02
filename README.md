# Mitti & More

A ceramics and home decor e-commerce project with an HTML/CSS/JavaScript storefront and a Node.js, Express, and MongoDB backend.

## Database work

The backend uses **MongoDB with Mongoose** to define and query application data:

- Users: registration, password hashing, login, and profiles.
- Products and categories: catalog data and product organization.
- Carts and orders: product references, line items, addresses, totals, and order status.
- Reviews, coupons, banners, and enquiries: supporting store data.

Schemas are in `backend/models/`. API routes are in `backend/routes/`.

## Technology

- Node.js and Express
- MongoDB and Mongoose
- JWT authentication and bcrypt password hashing
- Razorpay payment integration
- HTML, CSS, and JavaScript frontend

## Run locally

Install a Node.js version supported by the dependencies and start a local MongoDB instance, or use your own MongoDB connection string.

```sh
cd backend
npm ci
```

Copy `backend/.env.example` to `backend/.env` and configure `MONGO_URI` and a strong `JWT_SECRET`. Configure Razorpay test credentials if exercising payment routes. Keep real credentials outside Git.

From the `backend` directory:

```sh
node server.js
```

Open http://localhost:5000. The Express server serves the frontend and API routes.

## Repository structure

```text
backend/
  models/       MongoDB schemas
  routes/       Express API routes
  server.js     API and frontend server
  .env.example  Configuration template
frontend/
  index.html    Storefront
  pages/        Shop, product, cart, and account pages
  images/       Product images
```

## Project status

This repository contains a development snapshot of the local project. JavaScript source syntax was checked before upload; database-backed workflows and payment processing have not been verified end to end. The package currently has no automated test suite. Production deployment requires further testing and a security review.
