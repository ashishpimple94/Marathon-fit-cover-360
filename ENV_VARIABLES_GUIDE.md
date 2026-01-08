# Environment Variables Guide

## 📋 Complete List of Environment Variables

### For Local Development (`.env` file in `server/` folder)

```env
# ============================================
# HOSTINGER MAIL (Recommended for Production)
# ============================================
HOSTINGER_USER=shubham@fitcover360.com
HOSTINGER_PASSWORD=your_email_password_here

# ============================================
# SERVER CONFIGURATION
# ============================================
PORT=5001
WEBSITE_URL=http://localhost:3000
```

### For Render Deployment (Environment Variables in Render Dashboard)

Add these in Render Dashboard → Your Service → Environment:

```env
# ============================================
# HOSTINGER MAIL (Recommended)
# ============================================
HOSTINGER_USER=shubham@fitcover360.com
HOSTINGER_PASSWORD=your_email_password_here

# ============================================
# SERVER CONFIGURATION
# ============================================
PORT=5001
WEBSITE_URL=https://your-frontend-url.com
```

## 🔄 Alternative Email Services

### Option 1: SendGrid (Alternative)

```env
SENDGRID_API_KEY=your_sendgrid_api_key_here
PORT=5001
WEBSITE_URL=https://your-frontend-url.com
```

### Option 2: Zoho Mail (Alternative)

```env
ZOHO_USER=your-email@zoho.com
ZOHO_PASSWORD=your_app_password_here
PORT=5001
WEBSITE_URL=https://your-frontend-url.com
```

### Option 3: Gmail (Local Development Only)

```env
GMAIL_USER=shubham@fitcover360.com
GMAIL_APP_PASSWORD=your_gmail_app_password_here
PORT=5001
WEBSITE_URL=http://localhost:3000
```

## 📝 Variable Descriptions

### Email Service Variables (Choose ONE)

| Variable | Description | Required | Example |
|----------|-------------|----------|---------|
| `HOSTINGER_USER` | Hostinger email address | Yes (if using Hostinger) | `shubham@fitcover360.com` |
| `HOSTINGER_PASSWORD` | Hostinger email password | Yes (if using Hostinger) | `YourPassword123` |
| `SENDGRID_API_KEY` | SendGrid API key | Yes (if using SendGrid) | `SG.xxxxx` |
| `ZOHO_USER` | Zoho email address | Yes (if using Zoho) | `yourname@zoho.com` |
| `ZOHO_PASSWORD` | Zoho app password | Yes (if using Zoho) | `AppPassword123` |
| `GMAIL_USER` | Gmail address | Yes (if using Gmail) | `shubham@fitcover360.com` |
| `GMAIL_APP_PASSWORD` | Gmail app password | Yes (if using Gmail) | `xxxx xxxx xxxx xxxx` |

### Server Configuration Variables

| Variable | Description | Required | Default | Example |
|----------|-------------|----------|---------|---------|
| `PORT` | Server port | No | `5001` | `5001` |
| `WEBSITE_URL` | Frontend URL (for logo) | No | `http://localhost:3000` | `https://your-site.com` |

## 🎯 Priority Order

The server checks email services in this order:

1. **Hostinger** (if `HOSTINGER_USER` is set) ✅ **RECOMMENDED**
2. **SendGrid** (if `SENDGRID_API_KEY` is set)
3. **Zoho Mail** (if `ZOHO_USER` is set)
4. **Gmail** (fallback for local development)

## 📍 Where to Set Variables

### Local Development

Create `server/.env` file:
```bash
cd server
touch .env
# Then add variables as shown above
```

### Render Deployment

1. Go to Render Dashboard
2. Select your service
3. Go to **Environment** tab
4. Click **Add Environment Variable**
5. Add each variable one by one

## ✅ Recommended Setup for Render

```env
HOSTINGER_USER=shubham@fitcover360.com
HOSTINGER_PASSWORD=your_email_password
PORT=5001
WEBSITE_URL=https://your-frontend-url.com
```

## 🔒 Security Notes

1. **Never commit** `.env` file to git
2. `.env` is already in `.gitignore`
3. Use strong passwords
4. Don't share environment variables

## 🆘 Troubleshooting

### Email not working?

1. Check if correct email service variables are set
2. Verify password/API key is correct
3. Check Render logs for errors
4. Make sure only ONE email service is configured

### Port issues?

- Render automatically sets `PORT`
- You can override with `PORT=5001`
- Don't hardcode port in code

---

**For Render: Use `HOSTINGER_USER` and `HOSTINGER_PASSWORD`** 🚀

