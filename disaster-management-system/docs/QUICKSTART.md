# Quick Start Guide

Get your Disaster Management System up and running in 10 minutes!

## Prerequisites Checklist
- [ ] Node.js installed (`node -v` in terminal)
- [ ] MySQL installed and running
- [ ] Git installed (`git --version` in terminal)
- [ ] VS Code (optional but recommended)

## Step 1: Clone & Navigate (1 min)
```bash
cd d:\drm\disaster-management-system
```

## Step 2: Setup MySQL Database (2 min)

### Option A: Using Command Line
```bash
mysql -u root -p < database/schema.sql
```
When prompted, enter your MySQL password.

### Option B: Using MySQL Workbench
1. Open MySQL Workbench
2. Click "Create a new SQL Script tab"
3. Open and run `database/schema.sql`
4. Run `database/sample_data.sql`

## Step 3: Setup Backend (3 min)

```bash
cd backend

# Install dependencies
npm install

# Create .env file with your MySQL credentials
notepad .env
```

Add these lines to `.env`:
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=disaster_management
JWT_SECRET=your_secret_key_12345
NODE_ENV=development
```

Save and close.

## Step 4: Start Backend (1 min)

```bash
npm run dev
```

You should see: `Server running on http://localhost:5000`

## Step 5: Setup & Start Frontend (3 min)

Open a NEW terminal window:
```bash
cd frontend

# Install dependencies
npm install

# Start the app
npm start
```

React should automatically open in your browser at `http://localhost:3000`

## 🎉 You're Done!

Your app is now running! Try these:

### Test Registration
1. Click "Register"
2. Fill in details
3. Click "Register"

### Test Login
1. Go to Login page
2. Use your registered email and password

### Test Incident Reporting
1. Login first
2. Click "Report Incident"
3. Fill form and submit

### Test View All Reports
1. Click "Disasters" in navbar
2. See all reports

### Test Emergency Contacts
1. Click "Emergency" in navbar
2. View hospitals, police, etc.

## 📝 Test Data Available

Sample data already includes:
- 6 types of disasters
- 4 disaster zones
- 6 emergency contacts
- 5 relief resources

## 🔧 Common Issues & Solutions

### Port 3000 already in use
```bash
# Kill the process using port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### MySQL password incorrect
1. Verify you used correct MySQL root password
2. Reset MySQL password if forgotten

### npm install fails
```bash
# Clear npm cache
npm cache clean --force

# Try install again
npm install
```

### Backend not responding
- Ensure MySQL is running
- Check `.env` file has correct credentials
- Run: `npm run dev` in backend folder

## 📁 File Structure Quick Reference

```
disaster-management-system/
├── backend/ - Node.js Express API
│   ├── server.js - Main file
│   └── .env - Configuration
├── frontend/ - React app
│   ├── src/ - Source code
│   └── App.js - Main component
└── database/ - SQL files
    ├── schema.sql - Create tables
    └── sample_data.sql - Sample data
```

## 🚀 Next Steps

After running locally, try:
1. Add more disaster types
2. Create test users
3. Submit test reports
4. Explore all features

## 📚 Full Documentation

For detailed info, see [README.md](../README.md)

## ❓ Need Help?

Check the README.md file for:
- Full API documentation
- Database schema details
- Architecture explanation
- Deployment guide
