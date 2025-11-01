# Quick Setup Guide

## Prerequisites
- Node.js (v16+) installed
- MongoDB installed and running locally, OR MongoDB Atlas account

## Step-by-Step Setup

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file in backend directory with:
PORT=5000
MONGODB_URI=mongodb://localhost:27017/expense-tracker

# Start the backend server
npm run dev
```

**Note:** If using MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string.

### 2. Frontend Setup

Open a **new terminal window** and run:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

### 3. Access the Application

Open your browser and navigate to:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Verifying Setup

1. Check backend is running: Visit http://localhost:5000/api/health
   - Should return: `{"status":"OK","message":"Server is running"}`

2. Check frontend is running: Visit http://localhost:3000
   - Should see the Expense Tracker dashboard

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod` (if using local MongoDB)
- Check your `.env` file has the correct `MONGODB_URI`
- For MongoDB Atlas, ensure your IP is whitelisted

### Port Already in Use
- Change `PORT` in backend `.env` file
- Update frontend `vite.config.js` proxy target if needed

### CORS Issues
- Backend is configured to allow requests from `http://localhost:3000`
- Check that both servers are running

## Development

- Backend auto-reloads with `npm run dev` (using nodemon)
- Frontend auto-reloads with Vite hot module replacement

