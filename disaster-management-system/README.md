# Disaster Risk and Management System

A comprehensive fullstack web application for disaster risk management, emergency response, and community safety. Built with React, Node.js, Express, and MySQL.

## 🎯 Features

### User Features
- **User Registration & Login** - Secure authentication with JWT
- **Incident Reporting** - Report disasters with location, photos, and details
- **Real-time Dashboard** - Track your submitted reports
- **Emergency Contacts** - Quick access to hospitals, police, fire departments, shelters
- **Relief Resources** - Find food, water, medical supplies, volunteer opportunities
- **Disaster Information** - Learn about different disaster types and preparedness tips

### Admin Features
- **Report Management** - Verify, update, and resolve incident reports
- **Resource Management** - Add and update relief resources
- **Emergency Contact Management** - Manage emergency contact numbers and locations
- **Disaster Type Management** - Add new disaster types with preparedness tips

## 🛠 Tech Stack

### Frontend
- **React.js** - User interface
- **React Router** - Navigation
- **Bootstrap** - Responsive UI components
- **Axios** - HTTP requests

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL** - Database
- **JWT** - Authentication

### Deployment
- **Frontend** - Netlify/Vercel (Free)
- **Backend** - Render/Railway (Free tier)
- **Database** - MySQL Server (Free Community Edition)

## 📋 Prerequisites

Before you begin, ensure you have installed:
- Node.js (v14 or higher)
- npm (comes with Node.js)
- Git
- MySQL Server (Community Edition - Free)

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
cd disaster-management-system
```

### 2. Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Create .env file from example
copy .env.example .env

# Edit .env with your MySQL credentials
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=your_password
# DB_NAME=disaster_management
```

### 3. Setup Database

```bash
# Open MySQL command line or MySQL Workbench

# Execute the schema
mysql -u root -p < ../database/schema.sql

# Execute sample data (optional)
mysql -u root -p < ../database/sample_data.sql
```

### 4. Start Backend Server

```bash
# From backend folder
npm run dev
# Server will run on http://localhost:5000
```

### 5. Setup Frontend

```bash
cd ../frontend

# Install dependencies
npm install

# Start development server
npm start
# App will open on http://localhost:3000
```

## 📁 Project Structure

```
disaster-management-system/
├── backend/
│   ├── config/          # Database configuration
│   ├── controllers/      # Business logic
│   ├── models/          # Database models
│   ├── middleware/       # Authentication & validation
│   ├── routes/          # API endpoints
│   ├── server.js        # Main server file
│   └── package.json
├── frontend/
│   ├── public/          # Static files
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── services/    # API service
│   │   ├── styles/      # CSS files
│   │   ├── App.js       # Main app component
│   │   └── index.js     # Entry point
│   └── package.json
├── database/
│   ├── schema.sql       # Database schema
│   └── sample_data.sql  # Sample data
└── docs/                # Documentation
```

## 🔒 Database Schema

### Tables
- **users** - User accounts and profiles
- **disaster_types** - Types of disasters
- **disaster_zones** - Risk-prone areas
- **disaster_reports** - User incident reports
- **emergency_contacts** - Hospital, police, fire, ambulance numbers
- **relief_resources** - Relief camps, food, water, medical supplies
- **notifications** - User notifications
- **alerts** - Weather/government alerts
- **donations** - Donation tracking
- **volunteers** - Volunteer management

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (Protected)
- `PUT /api/auth/profile` - Update profile (Protected)

### Reports
- `GET /api/reports/all` - Get all reports
- `POST /api/reports` - Create report (Protected)
- `GET /api/reports/my/reports` - Get my reports (Protected)
- `PUT /api/reports/:id` - Update report (Protected)
- `GET /api/reports/status/:status` - Get reports by status

### Disaster Types
- `GET /api/disaster-types` - Get all types
- `POST /api/disaster-types` - Create type (Admin only)

### Emergency Contacts
- `GET /api/emergency-contacts` - Get all contacts
- `GET /api/emergency-contacts/type/:type` - Get by type
- `GET /api/emergency-contacts/city/:city` - Get by city

### Resources
- `GET /api/resources` - Get all resources
- `GET /api/resources/city/:city` - Get by city
- `POST /api/resources` - Create resource (Admin only)
- `PUT /api/resources/:id` - Update resource (Admin only)

## 🏗️ Architecture Diagram

```
┌─────────────────────────────────────────────┐
│           React Frontend (Port 3000)         │
│  ┌─────────────────────────────────────────┐ │
│  │ Pages: Home, Login, Register, Dashboard│ │
│  │ Components: Navbar, Footer, Cards      │ │
│  │ Services: API calls via Axios          │ │
│  └─────────────────────────────────────────┘ │
└──────────────────┬──────────────────────────┘
                   │ HTTP/CORS
┌──────────────────▼──────────────────────────┐
│   Express.js Backend API (Port 5000)        │
│  ┌─────────────────────────────────────────┐ │
│  │ Routes: Auth, Reports, Contacts...      │ │
│  │ Controllers: Business Logic             │ │
│  │ Models: Database Queries                │ │
│  │ Middleware: JWT Auth, CORS              │ │
│  └─────────────────────────────────────────┘ │
└──────────────────┬──────────────────────────┘
                   │ SQL Queries
┌──────────────────▼──────────────────────────┐
│      MySQL Database (localhost:3306)        │
│  - Users, Reports, Contacts, Resources    │
│  - Alerts, Donations, Volunteers          │
└──────────────────────────────────────────────┘
```

## 📱 Key Pages

1. **Home** - Landing page with features overview
2. **Login/Register** - User authentication
3. **Dashboard** - User's submitted reports and profile
4. **Report Incident** - Submit new disaster reports
5. **Disasters** - View all reports with filters
6. **Emergency Contacts** - Find nearby services
7. **Resources** - Find relief camps and supplies

## 🚢 Deployment Guide

### Deploy Backend (Render - Free Tier)
1. Push code to GitHub
2. Connect GitHub repo to Render
3. Set environment variables in Render
4. Deploy

### Deploy Frontend (Netlify - Free Tier)
1. Go to Netlify.com
2. Connect GitHub repository
3. Set environment variables
4. Deploy

### Database (MySQL Free Hosting Options)
- Use local MySQL or
- Use free tier services like AWS RDS or Google Cloud SQL

## 📝 Sample Data

The database includes sample data for:
- 6 disaster types
- 4 disaster zones
- 6 emergency contacts
- 5 relief resources

Run `sample_data.sql` after creating the schema.

## 🔄 Development Workflow

```bash
# Backend development
cd backend
npm run dev

# Frontend development (new terminal)
cd frontend
npm start

# Test API with Postman
# Import backend API routes

# Database management
mysql -u root -p disaster_management
SHOW TABLES;
```

## 🐛 Troubleshooting

### Backend not connecting to database
- Check MySQL is running
- Verify credentials in `.env` file
- Ensure database exists: `CREATE DATABASE disaster_management;`

### CORS errors
- Ensure CORS middleware is enabled in Express
- Check frontend `.env` has correct API URL

### Frontend not loading
- Clear browser cache
- Check if backend server is running
- Verify environment variables in `.env`

## 📚 Learning Resources

- Express.js: https://expressjs.com
- React: https://react.dev
- MySQL: https://dev.mysql.com
- JWT: https://jwt.io

## 🤝 Contributing

This is a final year project. Feel free to extend it with:
- SMS/Email alerts
- Mobile app version
- Advanced analytics
- Weather API integration
- Real-time notifications with WebSockets

## 📄 License

MIT License

## 👤 Author

Your Name - Final Year Project

## 📞 Support

For issues or questions, contact: info@disastermgmt.com

---

**Last Updated**: April 2026
**Version**: 1.0.0
