# EmailJS Configuration Guide

## Quick Setup (3 Steps)

### Step 1: Get EmailJS Credentials

1. **Sign up at EmailJS**: https://www.emailjs.com/
   - Create a free account
   - Verify your email

2. **Create Email Service**:
   - Go to Dashboard → "Email Services"
   - Click "Add New Service"
   - Choose Gmail (or your email provider)
   - Connect your email account
   - **Copy the Service ID** (e.g., `service_abc123`)

3. **Create Email Template**:
   - Go to "Email Templates"
   - Click "Create New Template"
   - **Subject**: `New {{form_type}} Submission`
   - **Content**: Use the template from `EMAILJS_SETUP.md`
   - **To Email**: `ashishpimple346@gmail.com`
   - **From Name**: `{{form_type}}`
   - **Reply To**: `{{reply_to}}`
   - **Copy the Template ID** (e.g., `template_xyz789`)

4. **Get Public Key**:
   - Go to "Account" → "General"
   - **Copy the Public Key** (e.g., `abcdefghijklmnop`)

### Step 2: Configure in Your Project

**Method 1: Using .env file (Recommended)**

1. Create a `.env` file in the root directory (same level as `package.json`)
2. Add these lines:

```env
REACT_APP_EMAILJS_SERVICE_ID=service_abc123
REACT_APP_EMAILJS_TEMPLATE_ID=template_xyz789
REACT_APP_EMAILJS_PUBLIC_KEY=abcdefghijklmnop
```

3. Replace the values with your actual credentials

**Method 2: Direct Configuration**

1. Open `src/services/emailService.js`
2. Find these lines (around line 25-27):
```javascript
const SERVICE_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID';
const TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID';
const PUBLIC_KEY = process.env.REACT_APP_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY';
```

3. Replace `'YOUR_SERVICE_ID'`, `'YOUR_TEMPLATE_ID'`, and `'YOUR_PUBLIC_KEY'` with your actual values:
```javascript
const SERVICE_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID || 'service_abc123';
const TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID || 'template_xyz789';
const PUBLIC_KEY = process.env.REACT_APP_EMAILJS_PUBLIC_KEY || 'abcdefghijklmnop';
```

### Step 3: Restart Server

After configuration, restart your development server:

```bash
npm start
```

## Testing

1. Fill out any form (Contact, Volunteer, Sponsor, etc.)
2. Submit the form
3. Check `ashishpimple346@gmail.com` inbox
4. You should receive an email with all form details

## Email Recipient

All form submissions will be sent to: **ashishpimple346@gmail.com**

## Example Configuration

If your EmailJS credentials are:
- Service ID: `service_abc123`
- Template ID: `template_xyz789`
- Public Key: `abcdefghijklmnop`

Then your `.env` file should look like:
```env
REACT_APP_EMAILJS_SERVICE_ID=service_abc123
REACT_APP_EMAILJS_TEMPLATE_ID=template_xyz789
REACT_APP_EMAILJS_PUBLIC_KEY=abcdefghijklmnop
```

## Troubleshooting

### Error: "412Gmail_API: Request had insufficient authentication scopes"

**Solution:**
1. Go to EmailJS Dashboard → "Email Services"
2. Find your Gmail service
3. Click on it → "Reconnect" or "Re-authenticate"
4. Make sure to grant ALL required permissions:
   - ✅ Send email on your behalf
   - ✅ Read email (if needed)
   - ✅ Manage email settings
5. Complete the OAuth flow
6. Save the service

**Alternative Solution:**
If Gmail keeps giving issues, use a different email service:
- **SMTP Service** (more reliable):
  1. In EmailJS, go to "Email Services"
  2. Click "Add New Service"
  3. Choose "SMTP" instead of Gmail
  4. Enter your email SMTP settings:
     - SMTP Server: `smtp.gmail.com` (for Gmail)
     - Port: `587`
     - Username: `ashishpimple346@gmail.com`
     - Password: Use Gmail App Password (not regular password)
  5. Save and get the new Service ID

**To get Gmail App Password:**
1. Go to Google Account → Security
2. Enable 2-Step Verification (if not enabled)
3. Go to "App Passwords"
4. Generate a new app password for "Mail"
5. Use this password in SMTP settings

### Other Issues

- **Emails not sending?** Check browser console for errors
- **"Email service not configured" message?** Make sure you've replaced all three values
- **Still not working?** Verify your EmailJS service is active in the dashboard
- **Template errors?** Make sure template variables match the code (see EMAILJS_SETUP.md)

## Need Help?

Check `EMAILJS_SETUP.md` for detailed template setup instructions.

