# Ngip Frontend (Admin + Cashier Web App)

React + Vite + TailwindCSS. Covers the Admin dashboard/products/cashiers screens and the Cashier POS (Quick Sale) screen. Customer-facing storefront comes in a later phase.

## Setup

```bash
cd frontend
npm install
cp .env.example .env
# edit VITE_API_URL if your backend isn't on localhost:5000

npm run dev   # http://localhost:5173
```

Log in with the seeded admin account (see backend README), or create a cashier account from the Admin → Cashiers screen and log in with that.

## Structure

```
src/
├── api/axios.js          # API client with auth token attached automatically
├── context/AuthContext   # login/logout state, persisted in localStorage
├── routes/ProtectedRoute # role-based route guard
├── components/
│   ├── common/Layout     # sidebar nav, role-aware links
│   ├── admin/             # StatCard, ProductFormModal
│   └── cashier/           # ReceiptView
├── pages/
│   ├── Login.jsx
│   ├── admin/             # Dashboard, Products, Cashiers
│   └── cashier/POS.jsx    # Quick Sale screen (the POS itself)
└── App.jsx                # route table
```

## What's working

- **Admin:** login, dashboard stats, product CRUD (with categories, stock, low-stock highlighting), cashier account creation/enable/disable
- **Cashier:** open shift (starting cash) → search/add products → cart with editable qty → checkout (cash/GCash/Maya/card) → auto change calculation → receipt view (print-ready) → close shift

## Not yet built (next phases)
- Customer-facing storefront (browse/cart/checkout) and mobile apps
- Shift summary / sales report screens
- Online payment gateway integration (currently POS assumes payment already collected)
