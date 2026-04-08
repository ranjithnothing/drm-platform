# 🎯 START HERE - Getting Your System Running

Follow this guide step-by-step to get your Disaster Management System running on your computer.

## ⏱️ Time Required: 15 minutes

---

## STEP 1: Install Required Software (5 MIN)

### ✅ Check if you have Node.js installed

Open PowerShell and type:
```powershell
node -v
```

**If you see a version number:** ✅ Skip to Step 2
**If you see an error:** ❌ Download Node.js

### ✅ Check if you have MySQL installed

```powershell
mysql --version
```

**If you see a version number:** ✅ You're good
**If you see an error:** ❌ Download MySQL Community Edition

### ✅ Check if you have Git installed

```powershell
git --version
```

**If you see a version number:** ✅ You're good
**If you see an error:** ❌ Download Git

---

## STEP 2: Start MySQL Server (2 MIN)

### ⚠️ Important: MySQL must be running!

**Windows:**
1. Open Services (search "Services" in Start menu)
2. Find "MySQL80" (or similar)
3. If it says "Stopped" → Right-click → "Start"
4. If it says "Running" → You're good ✅

**Alternative:**
```powershell
# If MySQL is installed as service, or
mysql -u root -p
```

If MySQL asks for password, enter it (default is often blank, just press Enter)

Type `exit` when done:
```
exit
```

---

## STEP 3: Setup Database (3 MIN)

Open PowerShell in the project folder:

```powershell
# Navigate to your project
cd d:\drm\disaster-management-system

# Create the database
mysql -u root -p < database\schema.sql
```

**When asked for password:** Enter your MySQL root password (if you set one)

**Then add sample data:**
```powershell
mysql -u root -p < database\sample_data.sql
```

✅ Database is ready!

---

## STEP 4: Setup Backend (3 MIN)

Open PowerShell:

```powershell
cd d:\drm\disaster-management-system\backend

# Install dependencies
npm install

# Create .env file
notepad .env
```

A notepad window opens. Copy and paste this:

```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=disaster_management
JWT_SECRET=your_secret_key_change_this_12345
NODE_ENV=development
```

**Save and close** (Ctrl+S, then close)

**Important:** If your MySQL has a password, replace the empty `DB_PASSWORD=` with your password.

Start the backend:
```powershell
npm run dev
```

You should see:
```
Server running on http://localhost:5000
```

✅ Backend is running! Leave this terminal open.

---

## STEP 5: Setup Frontend (2 MIN)

**Open a NEW PowerShell window** (Don't close the first one!)

```powershell
cd d:\drm\disaster-management-system\frontend

# Install dependencies
npm install

# Start the app
npm start
```

Wait... React will automatically open your browser.

✅ Your app is now running at http://localhost:3000!

---

## 🎉 SUCCESS! Your App is Running!

You should see:
- **Frontend**: http://localhost:3000 (Homepage visible)
- **Backend**: http://localhost:5000/api/health (Should say "Server is running")
- **Database**: MySQL running with tables created

---

## 🧪 Test Your App

### Test 1: Register a New User
1. Click "Register" button (top right)
2. Fill in your details:
   - Name: John Doe
   - Email: john@example.com
   - Password: password123
   - City: Bangalore
3. Click "Register"
4. You should see: "Registration successful! Please login."

### Test 2: Login
1. Click "Login" button
2. Enter your email and password
3. Click "Login"
4. You should see dashboard with welcome message

### Test 3: Submit Incident Report
1. After login, click "Report Incident"
2. Fill in the form:
   - Disaster Type: Flood
   - Title: Heavy Flooding in my area
   - Description: Streets are flooded...
   - Severity: Severe
3. Click "Submit Report"
4. You should see: "Report submitted successfully!"

### Test 4: View Reports
1. Click "Disasters" in navigation
2. You should see your submitted report
3. Try filtering by disaster type or status

### Test 5: View Emergency Contacts
1. Click "Emergency" in navigation
2. You should see hospitals, police, fire services, etc.

### Test 6: View Resources
1. Click "Resources" in navigation
2. You should see relief camps, food supplies, etc.

---

## ⚙️ Troubleshooting

### Issue: "MySQL Error: Access Denied"
**Solution:**
1. Check your MySQL password in `.env` file
2. Make sure it matches your actual MySQL password

### Issue: "Port 5000 is already in use"
**Solution:**
```powershell
# Find what's using the port
netstat -ano | findstr :5000

# Kill it (replace PID with number from above)
taskkill /PID 12345 /F
```

### Issue: "npm: command not found"
**Solution:** Restart your computer after installing Node.js

### Issue: App shows blank page
**Solution:**
1. Check browser console (F12)
2. Check if backend is running
3. Clear browser cache (Ctrl+Shift+Delete)

### Issue: Can't connect to database
**Solution:**
1. Make sure MySQL is running
2. Check credentials in `.env`
3. Try running schema again

---

## 📁 Project Files Location

All your files are in:
```
d:\drm\disaster-management-system\
```

### Important folders:
- `backend/` - Server code
- `frontend/` - Website code
- `database/` - Database files
- `docs/` - Documentation

---

## 📖 Full Documentation

For detailed information, see:

| File | What it covers |
|------|---|
| [README.md](../README.md) | Complete project guide |
| [QUICKSTART.md](QUICKSTART.md) | 10-minute setup |
| [API.md](API.md) | All API endpoints |
| [DEPLOYMENT.md](DEPLOYMENT.md) | How to deploy online |

---

## 🚀 What's Next?

After testing locally:

1. **Customize it:**
   - Add more features
   - Change colors/design
   - Add your institution name

2. **Prepare for final year project:**
   - Create database ER diagram
   - Write architecture document
   - Create test cases

3. **Deploy online (free):**
   - Push code to GitHub
   - Deploy frontend to Netlify
   - Deploy backend to Render
   - See [DEPLOYMENT.md](DEPLOYMENT.md)

---

## 💡 Tips

1. **Always open 2 terminals:**
   - Terminal 1: Backend running
   - Terminal 2: Frontend running

2. **Before closing:**
   - Stop frontend: Press Ctrl+C in frontend terminal
   - Stop backend: Press Ctrl+C in backend terminal
   - Stop MySQL: Open Services and Stop

3. **To restart:**
   - Make sure MySQL is running again
   - Open 2 new terminals in the correct folders
   - Run commands again

---

## 🎓 Learning Points

This project demonstrates:
- ✅ User registration and login
- ✅ Database design and queries
- ✅ REST API development
- ✅ Frontend-backend communication
- ✅ Authentication with JWT
- ✅ CRUD operations (Create, Read, Update, Delete)
- ✅ Form validation and error handling
- ✅ Responsive web design

---

## 📞 Need Help?

1. **Check README.md** for detailed documentation
2. **Check browser console** (F12) for errors
3. **Check terminal output** for error messages
4. **Google the error message** - Most errors are common!

---

## ✅ Checklist

- [ ] Node.js installed and working
- [ ] MySQL installed and running
- [ ] Database created with schema
- [ ] .env file created in backend
- [ ] Backend dependencies installed
- [ ] Backend running on port 5000
- [ ] Frontend dependencies installed
- [ ] Frontend running on port 3000
- [ ] Can access http://localhost:3000
- [ ] Can register a test user
- [ ] Can login with test user
- [ ] Can submit incident report
- [ ] Can view all reports

---

## 🎉 Congratulations!

You now have a **fully functional Disaster Management System** running locally!

**Next:**
- Test all features
- Explore the code
- Customize for your needs
- Deploy to production
- Present in your project!

---

**Questions?** Check the documentation files in the `docs/` folder!

**Ready to deploy?** See [DEPLOYMENT.md](DEPLOYMENT.md)

**Want API details?** See [API.md](API.md)

---

**Happy coding! 🚀**
