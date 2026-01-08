# Fix Gmail Authentication Error (412)

## Error: "412Gmail_API: Request had insufficient authentication scopes"

This error means your Gmail service in EmailJS doesn't have proper permissions.

## Solution 1: Re-authenticate Gmail Service

1. **Go to EmailJS Dashboard**
   - Visit https://dashboard.emailjs.com/
   - Login to your account

2. **Navigate to Email Services**
   - Click on "Email Services" in the left menu
   - Find your Gmail service

3. **Re-authenticate**
   - Click on your Gmail service
   - Click "Reconnect" or "Re-authenticate" button
   - **IMPORTANT**: When Google asks for permissions, make sure to:
     - ✅ Grant ALL requested permissions
     - ✅ Don't skip any permission requests
     - ✅ Complete the full OAuth flow

4. **Verify Permissions**
   - After re-authenticating, check that the service shows as "Connected"
   - Status should be "Active"

5. **Test Again**
   - Try submitting a form
   - Check if the error is resolved

## Solution 2: Use SMTP Instead (More Reliable)

If Gmail OAuth keeps giving issues, use SMTP service:

### Step 1: Get Gmail App Password

1. Go to your Google Account: https://myaccount.google.com/
2. Click "Security" in the left menu
3. Enable "2-Step Verification" (if not already enabled)
4. Scroll down to "App Passwords"
5. Click "App Passwords"
6. Select "Mail" and "Other (Custom name)"
7. Enter name: "EmailJS"
8. Click "Generate"
9. **Copy the 16-character password** (you'll need this)

### Step 2: Create SMTP Service in EmailJS

1. Go to EmailJS Dashboard → "Email Services"
2. Click "Add New Service"
3. Choose **"SMTP"** (not Gmail OAuth)
4. Fill in the details:
   - **Service Name**: Gmail SMTP
   - **SMTP Server**: `smtp.gmail.com`
   - **SMTP Port**: `587`
   - **SMTP Username**: `ashishpimple346@gmail.com`
   - **SMTP Password**: (paste the 16-character app password from Step 1)
   - **Secure Connection**: TLS
5. Click "Save"
6. **Copy the new Service ID**

### Step 3: Update Configuration

Update your `.env` file or `emailService.js` with the new SMTP Service ID:

```env
REACT_APP_EMAILJS_SERVICE_ID=service_xxxxx  # New SMTP service ID
REACT_APP_EMAILJS_TEMPLATE_ID=template_xxxxx  # Keep same
REACT_APP_EMAILJS_PUBLIC_KEY=xxxxx  # Keep same
```

### Step 4: Restart Server

```bash
npm start
```

## Why SMTP is Better

- ✅ More reliable than OAuth
- ✅ No authentication scope issues
- ✅ Works consistently
- ✅ Easier to set up

## Still Having Issues?

1. **Check EmailJS Dashboard**:
   - Make sure service status is "Active"
   - Verify service is connected

2. **Check Template**:
   - Make sure template is published
   - Verify template ID is correct

3. **Check Browser Console**:
   - Look for any other error messages
   - Check network tab for failed requests

4. **Contact Support**:
   - EmailJS Support: support@emailjs.com
   - Or check EmailJS documentation

