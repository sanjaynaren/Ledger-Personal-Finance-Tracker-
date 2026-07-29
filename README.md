# Ledger — Personal Finance Tracker (MERN Stack)

A full-stack personal finance tracker: authentication, transactions (income/expense),
categories, budgets with progress tracking, a dashboard with charts, and CSV export.

- **Backend:** Node.js + Express + MongoDB (Mongoose) + JWT auth
- **Frontend:** React (Vite) + Tailwind CSS + Zustand + Recharts + React Hook Form

## 1. Prerequisites

- Node.js 18+ and npm
- A MongoDB database — easiest option is a free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
  (or run MongoDB locally with `mongod` if you prefer)

## 2. Get a MongoDB connection string

1. Create a free account at MongoDB Atlas and create a free (M0) cluster.
2. Under **Database Access**, create a user with a username/password.
3. Under **Network Access**, add `0.0.0.0/0` (allow from anywhere) for local development.
4. Click **Connect → Drivers**, copy the connection string. It looks like:
   `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/finance-tracker`

## 3. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and fill in:
- `MONGO_URI` — the connection string from step 2
- `JWT_SECRET` — any long random string (e.g. run `openssl rand -base64 32`)
- `PORT` — defaults to 5000
- `CLIENT_URL` — defaults to `http://localhost:5173` (the frontend dev server)

Seed the default categories (Salary, Rent, Groceries, etc.) once:
```bash
npm run seed
```

Start the backend:
```bash
npm run dev
```
You should see `MongoDB connected: ...` and `Server running on port 5000`.
Verify it's alive: open `http://localhost:5000/api/health` — should return `{"status":"ok"}`.

## 4. Frontend setup

In a second terminal:
```bash
cd frontend
npm install
cp .env.example .env
```

`VITE_API_URL` in `.env` should point to `http://localhost:5000/api` (already the default).

Start the frontend:
```bash
npm run dev
```
Visit `http://localhost:5173`. Create an account on the Signup page, then start adding transactions.

## 5. Project structure

```
finance-tracker/
├── backend/
│   ├── config/db.js            # MongoDB connection
│   ├── models/                 # User, Category, Transaction, Budget
│   ├── controllers/            # Route handlers / business logic
│   ├── routes/                 # Express routers
│   ├── middleware/             # JWT auth, error handling
│   ├── seed/seedCategories.js  # Seeds default categories
│   └── server.js
└── frontend/
    └── src/
        ├── api/                # Axios wrappers per resource
        ├── store/               # Zustand stores (auth, categories)
        ├── components/          # layout, common, transactions, budgets, charts
        └── pages/                # Login, Signup, Dashboard, Transactions, Budgets, Reports
```

## 6. API overview

| Method | Route                        | Description                                  |
|--------|-------------------------------|-----------------------------------------------|
| POST   | /api/auth/signup             | Create account                                |
| POST   | /api/auth/login              | Log in, returns JWT                           |
| GET    | /api/auth/me                 | Current user profile (protected)              |
| GET    | /api/categories               | List global + custom categories               |
| POST   | /api/categories               | Create custom category                        |
| GET    | /api/transactions             | List transactions (filters + pagination)      |
| POST   | /api/transactions             | Create transaction                             |
| PUT    | /api/transactions/:id        | Update transaction                             |
| DELETE | /api/transactions/:id        | Delete transaction                             |
| GET    | /api/transactions/summary    | Dashboard totals + category + 6-month trend    |
| GET    | /api/budgets                  | Budgets for a month with computed spend        |
| POST   | /api/budgets                   | Create/update a budget (upsert)                |
| DELETE | /api/budgets/:id              | Delete a budget                                |

All routes except signup/login require `Authorization: Bearer <token>`.

## 7. Deployment

- **Database:** Keep using MongoDB Atlas (already cloud-hosted).
- **Backend:** Deploy to [Render](https://render.com) or [Railway](https://railway.app).
  Set the same environment variables as your local `.env` (`MONGO_URI`, `JWT_SECRET`, `PORT`, `CLIENT_URL` = your deployed frontend URL).
- **Frontend:** Deploy to [Vercel](https://vercel.com) or [Netlify](https://netlify.com).
  Set `VITE_API_URL` to your deployed backend URL, e.g. `https://your-api.onrender.com/api`.
- After deploying, update the backend's `CLIENT_URL` to match your deployed frontend's URL so CORS allows it.

## 8. Troubleshooting

- **"MongoServerError: bad auth"** — double check the username/password in `MONGO_URI` (special characters in the password must be URL-encoded).
- **CORS errors in the browser console** — make sure `CLIENT_URL` in the backend `.env` exactly matches the URL the frontend is running on.
- **401 errors right after login** — check that `JWT_SECRET` is set in the backend `.env` and the server was restarted after editing `.env`.
- **Empty category dropdowns** — you likely forgot to run `npm run seed` in the backend.

## 9. Suggested next features

- Multi-currency support (the `User.currency` field is already there, just needs conversion logic)
- Email alerts when a budget is close to its limit
- Automatic generation of recurring transactions via a scheduled job (`node-cron`)
- PDF export of reports (the CSV export is already implemented)
