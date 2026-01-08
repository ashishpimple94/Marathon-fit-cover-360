# Render Deployment Guide

## 🚀 Server Deployment on Render

### Step 1: Create SendGrid Account (Free)

1. Go to [SendGrid](https://signup.sendgrid.com/)
2. Sign up for free account (100 emails/day free)
3. Verify your email
4. Go to **Settings** → **API Keys**
5. Click **Create API Key**
6. Name it: `Marathon Website`
7. Select **Full Access** or **Restricted Access** → **Mail Send**
8. Copy the API key (you'll only see it once!)

### Step 2: Deploy Backend to Render

1. **Push code to GitHub** (if not already):
   ```bash
   git add .
   git commit -m "Ready for Render deployment"
   git push origin main
   ```

2. **Go to Render Dashboard**: https://dashboard.render.com

3. **Create New Web Service**:
   - Click **New** → **Web Service**
   - Connect your GitHub repository
   - Select the repository

4. **Configure Service**:
   - **Name**: `marathon-backend` (or any name)
   - **Environment**: `Node`
   - **Build Command**: `cd server && npm install`
   - **Start Command**: `cd server && npm start`
   - **Root Directory**: Leave empty (or set to `server` if needed)

5. **Add Environment Variables**:
   Click **Environment** tab and add:
   ```
   SENDGRID_API_KEY=your_sendgrid_api_key_here
   PORT=5001
   WEBSITE_URL=https://your-frontend-url.com
   ```

6. **Deploy**:
   - Click **Create Web Service**
   - Wait for deployment to complete
   - Copy the service URL (e.g., `https://marathon-backend.onrender.com`)

### Step 3: Update Frontend API URL

1. Update `src/services/emailService.js`:
   ```javascript
   const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://your-backend-url.onrender.com';
   ```

2. Or set environment variable in frontend build:
   ```
   REACT_APP_API_URL=https://your-backend-url.onrender.com
   ```

### Step 4: Deploy Frontend (Optional)

If deploying frontend to Render:

1. **Create Static Site**:
   - Click **New** → **Static Site**
   - Connect GitHub repository
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `build`

2. **Add Environment Variable**:
   ```
   REACT_APP_API_URL=https://your-backend-url.onrender.com
   ```

## 📧 Email Configuration

### Option 1: SendGrid (Recommended for Production)
- Free tier: 100 emails/day
- Set `SENDGRID_API_KEY` in Render environment variables
- Get API key from: https://app.sendgrid.com/settings/api_keys

### Option 2: Zoho Mail (Works Great on Render)
- Free tier available
- Set `ZOHO_USER` and `ZOHO_PASSWORD` in Render environment variables
- Create App Password: https://accounts.zoho.com/home#security/app-passwords
- SMTP Settings:
  - Host: smtp.zoho.com
  - Port: 587
  - Use App Password (not regular password)

### Option 3: Gmail SMTP (For Local Development)
- Uses **Gmail SMTP**
- Set `GMAIL_USER` and `GMAIL_APP_PASSWORD` in `.env`

## ✅ Testing

1. **Test Backend**:
   ```bash
   curl https://your-backend-url.onrender.com/api/health
   ```

2. **Test Email**:
   - Submit a form from frontend
   - Check `shubham@fitcover360.com` and `fitcover360@gmail.com`

## 🔧 Troubleshooting

### Email not sending?
- Check SendGrid API key is correct
- Verify SendGrid account is activated
- Check Render logs: `https://dashboard.render.com` → Your Service → Logs

### CORS errors?
- Backend already has CORS enabled
- Make sure frontend URL is allowed

### Port issues?
- Render automatically sets PORT
- Don't hardcode port in code

## 📝 Notes

- **Free Tier**: SendGrid allows 100 emails/day
- **Render Free Tier**: Services sleep after 15 min inactivity
- **Upgrade**: For production, consider paid plans

