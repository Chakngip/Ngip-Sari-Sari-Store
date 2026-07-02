# Ngip Backend

Express + Sequelize + PostgreSQL API covering Auth, Products, Categories, Admin (cashier management, dashboard), and POS (cashier sales, shifts, receipts).

## Setup

```bash
cd backend
npm install
cp .env.example .env
# edit .env with your PostgreSQL credentials

# create the database first, e.g.:
# createdb ngip_store

npm run seed   # creates first admin account + sample data
npm run dev    # starts on http://localhost:5000
```

Default seeded admin login:
- email: `[email protected]`
- password: `admin12345`
**Change this immediately after first login.**

## Key endpoints

| Method | Route | Role | Purpose |
|---|---|---|---|
| POST | /api/auth/login | any | login (customer/cashier/admin) |
| GET | /api/auth/me | any (auth) | current user profile |
| GET | /api/products | any | list products (search, category, barcode filters) |
| POST | /api/products | admin | create product |
| PUT | /api/products/:id | admin | update product |
| POST | /api/admin/cashiers | admin | create a cashier account |
| GET | /api/admin/dashboard/stats | admin | store-wide stats |
| POST | /api/pos/shift/open | cashier | start a shift |
| POST | /api/pos/sales | cashier | record a walk-in sale (deducts stock, returns receipt) |
| POST | /api/pos/shift/close | cashier | close shift, compute cash variance |

See `src/routes/*` for the full list.

## Notes
- `sequelize.sync({ alter: true })` auto-creates/updates tables in dev. Switch to `sequelize-cli` migrations before production.
- All monetary fields are `DECIMAL(10,2)`.
- Stock deduction on POS sale happens inside a DB transaction with row locking to prevent overselling.
