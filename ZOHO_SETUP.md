# Zoho Mail Setup for Render

## ✅ Zoho Mail works perfectly on Render!

Zoho Mail SMTP is a great alternative to SendGrid and works reliably on Render.

## 📋 Setup Steps

### Step 1: Create Zoho Account (if you don't have one)

1. Go to [Zoho Mail](https://www.zoho.com/mail/)
2. Sign up for free account
3. Verify your email

### Step 2: Enable Two-Factor Authentication

1. Go to [Zoho Account Security](https://accounts.zoho.com/home#security)
2. Enable **Two-Factor Authentication**
3. This is required to generate App Passwords

### Step 3: Generate App Password

1. Go to [App Passwords](https://accounts.zoho.com/home#security/app-passwords)
2. Click **Generate New Password**
3. Name it: `Marathon Website`
4. Copy the password (you'll only see it once!)
5. **Important**: Use this App Password, NOT your regular password

### Step 4: Add to Render Environment Variables

In Render dashboard, add these environment variables:

```
ZOHO_USER=your-email@zoho.com
ZOHO_PASSWORD=your_app_password_here
```

**Example:**
```
ZOHO_USER=ashishpimple346@zoho.com
ZOHO_PASSWORD=abcd1234efgh5678
```

### Step 5: Deploy

That's it! The server will automatically detect Zoho credentials and use Zoho SMTP.

## 🔧 Zoho SMTP Settings

- **Host**: `smtp.zoho.com`
- **Port**: `587` (TLS) or `465` (SSL)
- **Security**: TLS/STARTTLS
- **Authentication**: Required (App Password)

## ✅ Advantages of Zoho Mail

1. ✅ **Free tier available**
2. ✅ **Works reliably on Render**
3. ✅ **No API key needed** (just email + app password)
4. ✅ **Good deliverability**
5. ✅ **Easy setup**

## 🆚 Zoho vs SendGrid

| Feature | Zoho Mail | SendGrid |
|---------|-----------|----------|
| Free Tier | Yes | Yes (100/day) |
| Setup | Easy | Easy |
| Render Support | ✅ Works | ✅ Works |
| API Key Needed | No | Yes |
| App Password | Yes | No |

## 📧 Testing

After deployment, test with:

```bash
curl https://your-backend-url.onrender.com/api/health
```

Then submit a form to test email sending.

## 🔒 Security Notes

- **Never commit** `.env` file with passwords
- Use **App Password**, not regular password
- App Passwords are more secure than regular passwords

## 🆘 Troubleshooting

### Email not sending?

1. **Check App Password**: Make sure you're using App Password, not regular password
2. **Check 2FA**: Two-Factor Authentication must be enabled
3. **Check Environment Variables**: Verify they're set correctly in Render
4. **Check Logs**: Check Render logs for error messages

### "Authentication failed" error?

- Make sure you're using **App Password**, not regular password
- Verify 2FA is enabled on your Zoho account
- Check that email and password are correct in environment variables

### "Connection timeout" error?

- Check firewall settings
- Verify SMTP port 587 is not blocked
- Try port 465 with SSL instead

## 📝 Example Environment Variables

```env
# Zoho Mail Configuration
ZOHO_USER=yourname@zoho.com
ZOHO_PASSWORD=your_app_password_here

# Server Configuration
PORT=5001
WEBSITE_URL=https://your-frontend-url.com
```

---

**Zoho Mail is a great choice for Render deployment!** 🚀



