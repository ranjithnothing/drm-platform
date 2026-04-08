# Deployment Guide

Deploy your Disaster Management System to production for free!

## Overview

- **Frontend Hosting**: Netlify (Free tier)
- **Backend Hosting**: Render (Free tier) 
- **Database**: MySQL (use local or cloud free tier)

## Prerequisites

- GitHub account (free)
- Netlify account (free)
- Render account (free)

## Step 1: Push Code to GitHub

### Create GitHub Repository
1. Go to github.com
2. Click "New repository"
3. Name: `disaster-management-system`
4. Click "Create repository"

### Initialize Git & Push Code

```bash
# From project root directory
git init
git add .
git commit -m "Initial commit: Disaster Management System"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/disaster-management-system.git
git push -u origin main
```

## Step 2: Deploy Backend on Render

### Create Render Account
1. Visit https://render.com
2. Sign up with GitHub
3. Authorize Render

### Create Web Service

1. Click "New +" → "Web Service"
2. Connect your GitHub repository
3. Fill in details:
   - **Name**: `disaster-management-api`
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

### Set Environment Variables

Click "Environment" and add:
```
PORT=5000
DB_HOST=[your-mysql-host]
DB_USER=[your-mysql-user]
DB_PASSWORD=[your-mysql-password]
DB_NAME=disaster_management
JWT_SECRET=[generate-random-secret]
NODE_ENV=production
```

For MySQL hosting, use:
- **Free Option 1**: AWS RDS Free Tier
- **Free Option 2**: Google Cloud SQL Free Tier
- **Free Option 3**: Keep local MySQL (ensure it's publicly accessible)

### Deploy
- Click "Create Web Service"
- Wait for deployment (5-10 minutes)
- Your API URL: `https://disaster-management-api.onrender.com`

## Step 3: Deploy Frontend on Netlify

### Create Netlify Account
1. Visit https://netlify.com
2. Sign up with GitHub

### Deploy from GitHub

1. Click "Add new site" → "Import an existing project"
2. Select GitHub and authorize
3. Choose your repository
4. Fill in build settings:
   - **Base Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Publish Directory**: `build`

### Set Environment Variables

Click "Site settings" → "Build & deploy" → "Environment"

Add:
```
REACT_APP_API_URL=https://disaster-management-api.onrender.com/api
```

### Deploy
- Click "Deploy site"
- Wait for build (2-5 minutes)
- Your site URL: `https://[random-name].netlify.app`

## Step 4: Database Setup

### Option A: Use Render PostgreSQL (Recommended Free)

1. On Render dashboard, click "New +" → "PostgreSQL"
2. Configure and note the connection string
3. Convert schema to PostgreSQL format if needed

### Option B: AWS RDS Free Tier

1. Go to aws.amazon.com
2. Sign up for free tier
3. Create RDS MySQL instance
4. Get connection endpoint

### Option C: Google Cloud SQL Free Tier

1. Go to cloud.google.com
2. Sign up for free trial
3. Create MySQL instance
4. Get public IP address

## Step 5: Update Frontend Configuration

Update `.env` in frontend:
```
REACT_APP_API_URL=https://your-render-backend-url/api
```

Then:
```bash
git add .
git commit -m "Update API URL for production"
git push
```

Netlify will auto-redeploy.

## Step 6: Test Production Site

1. Visit your Netlify URL: `https://[name].netlify.app`
2. Test registration
3. Test login
4. Test incident reporting
5. Check if data saves to database

## Troubleshooting Deployment

### Backend not deploying
- Check logs on Render dashboard
- Ensure `npm run dev` works locally
- Verify start command: `npm start`

### Frontend shows blank page
- Check browser console for errors
- Verify `REACT_APP_API_URL` in Netlify environment
- Clear browser cache

### Database connection fails
- Verify IP whitelist settings
- Ensure credentials are correct
- Test connection locally first

### CORS errors
- Backend CORS should allow frontend URL
- Update in `server.js` if needed:
```javascript
const cors = require('cors');
app.use(cors({
  origin: 'https://your-netlify-url.netlify.app'
}));
```

## Monitor Your Deployment

### Render Dashboard
- Check backend logs
- Monitor deployment status
- Check resource usage

### Netlify Dashboard
- View build logs
- Check deployment history
- Monitor site performance

## Scale Your Deployment

When you outgrow free tier:

### Backend
- Upgrade Render paid plan ($7/month)
- Or use Railway, DigitalOcean

### Frontend
- Upgrade Netlify paid plan ($11+/month)
- Or use Vercel ($5-20/month)
- Or use GitHub Pages (free but limited)

### Database
- Upgrade AWS RDS
- Use PlanetScale (free tier available)
- Use MongoDB Atlas (free tier)

## Performance Tips

1. **Enable compression** in backend
2. **Optimize images** before upload
3. **Use CDN** for static files (Netlify provides)
4. **Add caching** headers
5. **Monitor database** for slow queries

## Security Checklist

- [ ] Change default MySQL password
- [ ] Use strong JWT secret
- [ ] Enable HTTPS (Netlify/Render handle this)
- [ ] Hide sensitive data in `.env`
- [ ] Add rate limiting to API
- [ ] Validate all inputs
- [ ] Enable CORS only for your domain

## Domain Setup (Optional)

### Buy Domain
- Namecheap, GoDaddy, Google Domains (free .dev domain possible)

### Connect to Netlify
1. Go to Netlify site settings
2. Click "Domain management"
3. Add custom domain
4. Configure DNS

### Custom Domain for Backend
1. Render supports custom domains
2. Configure DNS similar to frontend

## Backup Strategy

### Database Backups
```bash
# Regular MySQL backup
mysqldump -u root -p disaster_management > backup.sql

# Store backups in GitHub (private repo) or Google Drive
```

### GitHub as Backup
- GitHub stores your code automatically
- Enable branch protection
- Regular local backups

## Cost Summary

**Free Tier Monthly Costs**:
- Netlify: $0 (free tier)
- Render: $0 (free tier, limited resources)
- Database: $0-15 (depends on choice)
- Domain: $10-12/year (optional)

**Total**: $0-15/month for production site!

## Next Steps for Production

1. Add SSL certificate (automatic on Netlify/Render)
2. Set up automated backups
3. Add monitoring and alerts
4. Implement logging system
5. Add analytics
6. Set up CI/CD pipeline for auto-deploy

For detailed deployment info on specific platforms, visit:
- Netlify: https://docs.netlify.com
- Render: https://render.com/docs
- AWS: https://aws.amazon.com/getting-started
