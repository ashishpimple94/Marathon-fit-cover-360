# Password Setup Guide

## 🔐 Which Password to Use?

### For Render Deployment (Recommended) - Hostinger Email

**Use Hostinger Email Password:**

1. **Login to Hostinger**:
   - Go to https://hpanel.hostinger.com/
   - Login with your Hostinger account

2. **Get Email Password**:
   - Go to **Email** section
   - Find `shubham@fitcover360.com`
   - Use the **email account password** (the password you use to login to email)

3. **Add to Render Environment Variables**:
   ```
   HOSTINGER_USER=shubham@fitcover360.com
   HOSTINGER_PASSWORD=your_hostinger_email_password_here
   ```

**Example:**
```
HOSTINGER_USER=shubham@fitcover360.com
HOSTINGER_PASSWORD=MySecurePassword123
```

---

### For Local Development - Gmail (Optional)

**Use Gmail App Password:**

1. **Enable 2-Step Verification**:
   - Go to https://myaccount.google.com/security
   - Enable 2-Step Verification

2. **Generate App Password**:
   - Go to https://myaccount.google.com/apppasswords
   - Select "Mail" and "Other (Custom name)"
   - Name it: "Marathon Website"
   - Copy the 16-character password (e.g., `abcd efgh ijkl mnop`)

3. **Add to `server/.env` file**:
   ```env
   GMAIL_USER=shubham@fitcover360.com
   GMAIL_APP_PASSWORD=abcdefghijklmnop
   ```

**Note:** Remove spaces from App Password when adding to .env

---

## 📝 Quick Setup

### For Render (Production):

```env
HOSTINGER_USER=shubham@fitcover360.com
HOSTINGER_PASSWORD=your_email_password
```

### For Local Development:

```env
GMAIL_USER=shubham@fitcover360.com
GMAIL_APP_PASSWORD=your_gmail_app_password
```

---

## ⚠️ Important Notes

1. **Hostinger Password**: Use the regular email password (not App Password)
2. **Gmail Password**: Use App Password (not regular password)
3. **Never commit passwords** to git (`.env` is in `.gitignore`)
4. **Keep passwords secure** - don't share them

---

## 🔍 Where to Add Password?

### Render Dashboard:
1. Go to your service
2. Click **Environment** tab
3. Add `HOSTINGER_PASSWORD` variable
4. Paste your password

### Local Development:
1. Create `server/.env` file
2. Add password there
3. File is already in `.gitignore`

---

## ✅ Testing

After adding password, restart server:
```bash
cd server
npm start
```

You should see:
```
✅ Hostinger Mail SMTP Server is ready to send emails
```

---

**For Render: Use Hostinger email password** 🔐



