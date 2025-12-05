# FinDash

FinDash is a comprehensive financial dashboard application built with React and Tailwind CSS.

## Features

- **Dashboard**: Overview of cash flow, spending vs income, and recurring transactions.
- **Accounts**: Detailed view of checking, savings, and credit card accounts.
- **Transactions**: Searchable and filterable transaction history.
- **Budgets**: Interactive bubble chart visualization using D3.js.
- **Spending**: Analytics and trends.

## Setup

### Frontend (Development)
The frontend runs purely in the browser. 
1. Open the project.
2. The app uses `LocalStorage` by default if the backend is not running.

### Backend (Docker)
To enable the full-stack experience with the API:

1. Ensure Docker is installed.
2. Run the following command in the project root:
   ```bash
   docker-compose up --build
   ```
3. The backend will start on `http://localhost:3001`.
4. Refresh the frontend application. It will automatically detect the backend and switch from LocalStorage to the API.

## Tech Stack
- **Frontend**: React, Tailwind CSS, Recharts, D3.js, Lucide Icons.
- **Backend**: Node.js, Express (Dockerized).
- **Data**: In-memory store (backend) or LocalStorage (fallback).
