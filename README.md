# Saad Frontend

Responsive Next.js App Router frontend for the Lahore home-kitchen marketplace. Phase 1 includes the public menu, customer/vendor registration, login, account page, vendor product management and a read-only admin overview.

## Run locally

1. Install Node.js 22+.
2. Start Saad-Backend (MongoDB required) at http://localhost:5000.
3. Run `npm ci` (or `npm install` if no lockfile exists).
4. Copy `.env.example` to `.env.local` and set `BACKEND_URL`.
5. Run `npm run dev`, open http://localhost:3000.

`npm run build` builds production assets; `npm start` runs the production frontend. BACKEND_URL is server-side and should point to the deployed API origin. Browser requests use the same-origin /api proxy; session cookies are HTTP-only. There are no demo credentials or hardcoded dishes. Register a vendor, create a dish, and view it in the public catalog.

Phase 1 does not implement checkout, orders, delivery, direct image uploads or online payments. The generated food photograph is illustrative, not a vendor listing. For production, configure HTTPS, MongoDB, environment variables, and the exact frontend origin on the API.
