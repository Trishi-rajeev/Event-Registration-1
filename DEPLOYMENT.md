# Event Registration Platform - Complete Deployment Guide

## Overview
This guide covers deploying the Event Registration application with:
- **Backend**: Render.com (Spring Boot + MySQL)
- **Frontend**: Netlify (React/Vite)

---

## Part 1: Backend Deployment (Render)

### Prerequisites
- GitHub account
- Render account (https://render.com)
- Code pushed to GitHub repository

### Step 1: Push Code to GitHub

```bash
cd "c:\Users\trish\OneDrive\Desktop\Event Registration"
git init
git add .
git commit -m "Initial commit with Render and Netlify config"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/event-registration.git
git push -u origin main
```

### Step 2: Deploy Backend on Render

#### Option A: Using Blueprint (Recommended)

1. **Login to Render**: https://render.com
2. Click **"New +"** → **"Blueprint"**
3. **Connect Repository**: Select your GitHub repository
4. **Review Configuration**: Render will detect `render.yaml`
5. **Click "Apply"**: This creates:
   - MySQL Database: `event-registration-db`
   - Web Service: `event-registration-backend`
6. **Wait for Deployment**: Takes 5-10 minutes
7. **Copy Backend URL**: e.g., `https://event-registration-backend.onrender.com`

#### Option B: Manual Setup

1. **Create MySQL Database**:
   - Click **"New +"** → **"MySQL"**
   - Name: `event-registration-db`
   - Database: `event_registration`
   - User: `event_user`
   - Click **"Create Database"**
   - Note the **Internal Database URL**

2. **Create Web Service**:
   - Click **"New +"** → **"Web Service"**
   - Connect your repository
   - **Name**: `event-registration-backend`
   - **Region**: Oregon (or closest)
   - **Branch**: `main`
   - **Root Directory**: Leave empty
   - **Runtime**: Java
   - **Build Command**: `cd backend && mvn clean install -DskipTests`
   - **Start Command**: `cd backend && java -jar target/backend-0.0.1-SNAPSHOT.jar`

3. **Set Environment Variables**:
   ```
   SPRING_PROFILES_ACTIVE=prod
   DATABASE_URL=<Internal-Database-URL>
   DB_USERNAME=event_user
   DB_PASSWORD=<from-database-credentials>
   JWT_SECRET=404E635266556A586E3272357538782F413F4428472B4B6250645367566B5970
   FRONTEND_URL=https://your-app.netlify.app
   PORT=8080
   ```

4. **Deploy**: Click **"Create Web Service"**

### Step 3: Test Backend

```bash
# Test events endpoint
curl https://event-registration-backend.onrender.com/api/events

# Seed database with an event
curl -X POST https://event-registration-backend.onrender.com/api/events \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Tech Hackathon 2024",
    "description": "A hackathon for developers",
    "date": "2024-12-01T10:00:00",
    "location": "San Francisco",
    "price": 0.0
  }'
```

---

## Part 2: Frontend Deployment (Netlify)

### Step 1: Prepare Frontend

The following files are already configured:
- ✅ `netlify.toml` - Build configuration
- ✅ `frontend/public/_redirects` - SPA routing
- ✅ `frontend/.env.production` - Production API URL
- ✅ `frontend/src/api.js` - Environment variable support

### Step 2: Deploy to Netlify

#### Option A: Netlify UI (Recommended)

1. **Login to Netlify**: https://app.netlify.com
2. **Click "Add new site"** → **"Import an existing project"**
3. **Connect to GitHub**: Authorize Netlify
4. **Select Repository**: Choose your event-registration repo
5. **Configure Build Settings**:
   - **Base directory**: `frontend`
   - **Build command**: `npm run build`
   - **Publish directory**: `frontend/dist`
6. **Add Environment Variable**:
   - Click **"Show advanced"**
   - Add variable:
     - **Key**: `VITE_API_URL`
     - **Value**: `https://event-registration-backend.onrender.com/api`
7. **Click "Deploy site"**
8. **Wait for Deployment**: Takes 2-3 minutes
9. **Copy Site URL**: e.g., `https://your-app.netlify.app`

#### Option B: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy from frontend directory
cd frontend
netlify deploy --prod

# Follow prompts:
# - Create & configure new site
# - Build command: npm run build
# - Publish directory: dist
```

### Step 3: Update Backend CORS

1. **Go to Render Dashboard**
2. **Select your backend service**
3. **Click "Environment"**
4. **Update `FRONTEND_URL`**:
   ```
   FRONTEND_URL=https://your-actual-app.netlify.app
   ```
5. **Save Changes** (backend will auto-redeploy)

### Step 4: Custom Domain (Optional)

#### On Netlify:
1. Go to **"Domain settings"**
2. Click **"Add custom domain"**
3. Follow DNS configuration steps

#### Update Backend:
- Update `FRONTEND_URL` in Render to your custom domain

---

## Part 3: Verification

### Test Complete Flow

1. **Visit Frontend**: `https://your-app.netlify.app`
2. **Sign Up**: Create a new account
3. **Login**: Use your credentials
4. **View Events**: Should load from backend
5. **Register for Event**: Test protected route
6. **Check Confirmation**: Verify ticket creation

### Common Issues & Solutions

#### Frontend Shows "Network Error"
- ✅ Check `VITE_API_URL` in Netlify environment variables
- ✅ Verify backend is running on Render
- ✅ Check browser console for CORS errors

#### CORS Error
- ✅ Verify `FRONTEND_URL` in Render matches your Netlify URL exactly
- ✅ No trailing slash in URLs
- ✅ Redeploy backend after changing CORS settings

#### Backend 502 Error
- ✅ Backend is starting (wait 1-2 minutes)
- ✅ Check Render logs for errors
- ✅ Verify DATABASE_URL is correct

#### Login Not Working
- ✅ Check JWT_SECRET is set in Render
- ✅ Verify backend logs for authentication errors
- ✅ Clear browser cookies and try again

---

## Part 4: Environment Variables Summary

### Render (Backend)
```
SPRING_PROFILES_ACTIVE=prod
DATABASE_URL=<from-render-mysql>
DB_USERNAME=event_user
DB_PASSWORD=<from-render-mysql>
JWT_SECRET=404E635266556A586E3272357538782F413F4428472B4B6250645367566B5970
FRONTEND_URL=https://your-app.netlify.app
PORT=8080
```

### Netlify (Frontend)
```
VITE_API_URL=https://event-registration-backend.onrender.com/api
```

---

## Part 5: Monitoring & Maintenance

### Render Dashboard
- **Logs**: Real-time backend logs
- **Metrics**: CPU, Memory usage
- **Events**: Deployment history

### Netlify Dashboard
- **Deploys**: Build logs and history
- **Functions**: Serverless functions (if added)
- **Analytics**: Page views (paid feature)

### Free Tier Limitations

**Render Free Tier:**
- Services spin down after 15 minutes of inactivity
- First request takes 30-60 seconds (cold start)
- 750 hours/month free
- MySQL database deleted after 90 days inactivity

**Netlify Free Tier:**
- 100 GB bandwidth/month
- 300 build minutes/month
- Unlimited sites
- Auto SSL certificates

---

## Part 6: Continuous Deployment

### Automatic Deployments

**Backend (Render):**
- Automatically deploys on every push to `main` branch
- Can configure branch-specific deployments

**Frontend (Netlify):**
- Automatically deploys on every push to `main` branch
- Can configure deploy previews for pull requests

### Manual Deployment

**Render:**
- Click "Manual Deploy" → "Deploy latest commit"

**Netlify:**
- Click "Trigger deploy" → "Deploy site"

---

## Part 7: Production Checklist

Before going live:

- [ ] Update JWT_SECRET to a strong random value
- [ ] Set up custom domain
- [ ] Configure SSL certificates (auto on Netlify/Render)
- [ ] Set up database backups (Render paid plan)
- [ ] Add monitoring/alerting
- [ ] Test all user flows in production
- [ ] Set up error tracking (e.g., Sentry)
- [ ] Review CORS settings
- [ ] Test on multiple devices/browsers
- [ ] Set up analytics (Google Analytics, etc.)

---

## URLs After Deployment

- **Frontend**: `https://your-app.netlify.app`
- **Backend API**: `https://event-registration-backend.onrender.com/api`
- **Database**: Internal only (not publicly accessible)

---

## Support & Resources

- **Render Docs**: https://render.com/docs
- **Netlify Docs**: https://docs.netlify.com
- **Spring Boot**: https://spring.io/guides
- **React**: https://react.dev

---

## Quick Commands Reference

```bash
# Test backend locally
cd backend
mvn spring-boot:run

# Test frontend locally
cd frontend
npm run dev

# Build frontend for production
cd frontend
npm run build

# Deploy to Netlify via CLI
cd frontend
netlify deploy --prod

# View Render logs
# (Use Render dashboard)

# View Netlify logs
netlify logs
```
