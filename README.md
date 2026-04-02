# Finance Data Processing Backend

## Overview
This is a backend system for a finance dashboard, implementing role-based access control (RBAC) and CRUD operations for financial records. It also provides summary APIs for dashboard insights like total income, expenses, net balance, and category-wise totals.

## Features
- Role-based access control:
  - **Admin**: Full access (create, read, update, delete records, manage users)
  - **Analyst**: Can view records and dashboard summaries
  - **Viewer**: Can only view dashboard summaries
- CRUD operations for financial records (income & expense)
- Filtering records by type & category
- Dashboard summary APIs (total income, total expense, net balance, category-wise totals)
- Middleware for authentication & role authorization
- Proper error handling & input validation

## Tech Stack
- Node.js
- Express.js
- MongoDB & Mongoose
- JavaScript (ES6)

## Setup & Run Locally
1. Clone the repo:
```bash
git clone https://github.com/Ashlesha-17/finance-backend.git