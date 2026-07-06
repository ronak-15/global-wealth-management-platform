# Meridian Wealth - Global Wealth Management & Alternative Asset Intelligence Platform

A full-stack enterprise-level wealth management application built with MERN stack (MongoDB, Express, React, Node.js).

## Features

- **Complete RBAC**: Admin, Relationship Manager, Investor, Auditor roles
- **Authentication**: JWT, Refresh Tokens, Email Verification
- **Executive Dashboard**: Portfolio overview, asset allocation, growth charts, risk analytics
- **Multi-Asset Support**: Public Equity, Fixed Income, Real Estate, Private Equity, Alternatives
- **Family Office Management**: Trusts, Companies, Investment Accounts
- **Alternative Asset Marketplace**: Browse investments, fractional ownership
- **Capital Calls Management**: Upcoming, Paid, Missed calls with notifications
- **Cash Flow Engine**: Automated income tracking, forecasting
- **Risk Analytics**: Volatility, concentration, diversification, heatmaps
- **AI Insights**: Rule-based portfolio recommendations
- **Reporting**: Monthly/annual reports, export options
- **Premium UI**: Navy Blue/Gold theme, glassmorphism, responsive design

## Tech Stack

### Frontend
- React 19
- React Router
- Context API
- Tailwind CSS
- Framer Motion
- Recharts
- Lucide Icons
- Axios

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcrypt
- Helmet, CORS

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or Atlas)

### Installation

1. Clone or download the repository
2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```
3. Install frontend dependencies:
   ```bash
   cd ../client
   npm install
   ```
4. Configure environment variables in `backend/.env` (see backend/.env for example)
5. Start MongoDB locally or use MongoDB Atlas
6. Run backend (from backend directory):
   ```bash
   npm run dev
   ```
7. Run frontend (from client directory):
   ```bash
   npm run dev
   ```

## Project Structure

```
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seed/
│   └── server.js
└── client/
    ├── public/
    └── src/
        ├── assets/
        ├── components/
        ├── context/
        ├── hooks/
        ├── layouts/
        ├── pages/
        ├── services/
        └── utils/
```
