# Hostinger Email Setup for Render

## ✅ Hostinger Email works perfectly on Render!

Hostinger email (`shubham@fitcover360.com`) will work great on Render deployment.

## 📋 Setup Steps

### Step 1: Get Hostinger Email Credentials

1. **Login to Hostinger**:
   - Go to [Hostinger hPanel](https://hpanel.hostinger.com/)
   - Login with your account

2. **Access Email Settings**:
   - Go to **Email** section
   - Find your email: `shubham@fitcover360.com`
   - Note: You'll need the email password

3. **SMTP Settings**:
   - **Host**: `smtp.hostinger.com`
   - **Port**: `587` (TLS) or `465` (SSL)
   - **Security**: TLS/STARTTLS
   - **Username**: `shubham@fitcover360.com`
   - **Password**: Your email password

### Step 2: Add to Render Environment Variables

In Render dashboard, add these environment variables:

```
HOSTINGER_USER=shubham@fitcover360.com
HOSTINGER_PASSWORD=your_email_password_here
```

**Example:**
```
HOSTINGER_USER=shubham@fitcover360.com
HOSTINGER_PASSWORD=YourSecurePassword123
```

### Step 3: Deploy

That's it! The server will automatically:
- Use Hostinger SMTP
- Send emails from `shubham@fitcover360.com`
- CC to `fitcover360@gmail.com`

## 🔧 Hostinger SMTP Settings

- **Host**: `smtp.hostinger.com`
- **Port**: `587` (TLS) or `465` (SSL)
- **Security**: TLS/STARTTLS
- **Authentication**: Required
- **Username**: Full email address
- **Password**: Email password

## ✅ Email Configuration

### From Address:
- **Primary**: `shubham@fitcover360.com` (from Hostinger)

### To Address:
- **Primary**: `shubham@fitcover360.com`

### CC Address:
- **CC**: `fitcover360@gmail.com`

## 🚀 Advantages of Hostinger Email

1. ✅ **Professional email address** (`@fitcover360.com`)
2. ✅ **Works reliably on Render**
3. ✅ **No API key needed** (just email + password)
4. ✅ **Good deliverability**
5. ✅ **Easy setup**
6. ✅ **Branded email** (looks professional)

## 📧 Testing

After deployment, test with:

```bash
curl https://your-backend-url.onrender.com/api/health
```

Then submit a form to test email sending.

## 🔒 Security Notes

- **Never commit** `.env` file with passwords
- Use strong password for email account
- Consider using app-specific password if available

## 🆘 Troubleshooting

### Email not sending?

1. **Check Password**: Make sure password is correct
2. **Check Email**: Verify `shubham@fitcover360.com` exists
3. **Check Environment Variables**: Verify they're set correctly in Render
4. **Check Logs**: Check Render logs for error messages

### "Authentication failed" error?

- Verify email and password are correct
- Make sure you're using the full email address as username
- Check if email account is active in Hostinger

### "Connection timeout" error?

- Check firewall settings
- Verify SMTP port 587 is not blocked
- Try port 465 with SSL instead

### "535 Authentication failed" error?

- Double-check password
- Make sure email account is not suspended
- Verify SMTP is enabled for this email account

## 📝 Example Environment Variables

```env
# Hostinger Email Configuration
HOSTINGER_USER=shubham@fitcover360.com
HOSTINGER_PASSWORD=your_email_password_here

# Server Configuration
PORT=5001
WEBSITE_URL=https://your-frontend-url.com
```

## 🎯 Priority Order

The server checks email services in this order:

1. **Hostinger** (if `HOSTINGER_USER` is set) ✅ **RECOMMENDED**
2. SendGrid (if `SENDGRID_API_KEY` is set)
3. Zoho Mail (if `ZOHO_USER` is set)
4. Gmail (fallback for local development)

---

**Hostinger email (`shubham@fitcover360.com`) is perfect for Render deployment!** 🚀

Your emails will be sent from a professional `@fitcover360.com` address!

