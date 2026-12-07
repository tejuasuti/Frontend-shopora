# SHOPORA — Your Daily Edit (Frontend)

React + Vite (JavaScript + CSS) frontend for the SHOPORA E-Commerce platform.

## Features
- Editorial Login, Create Account & Forgot Password with 6-digit Email OTP Verification (`/`, `/create-account`, `/forgot-password`, `/verify-otp`, `/reset-password`)
- Curated Storefront (`/shop`), Categories (`/category/:category`), and Product Details (`/product/:id`)
- Shopping Bag & 5-Step Checkout (`/cart`, `/checkout`: Cart, Delivery Address, Order Summary, Sandbox Payment [COD, UPI, Debit Card, Credit Card, Net Banking], Confirmation)
- My Orders with live status timeline (`/orders`)
- Admin Product & Order Management with image upload (`/admin`)
- AI Shopping Assistant floating chatbox with guided 5-question finder and natural-language product search

## Run Locally
```bash
npm install
npm run dev
```
By default, Vite proxies `/api` and `/uploads` requests to the Spring Boot backend at `http://localhost:8080` (configurable via `VITE_BACKEND_URL`).
