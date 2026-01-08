# Quick Fix: EmailJS Error

## Problem
Email sending fail ho raha hai with error: `EmailJSResponseStatus`

## Solution Steps

### Step 1: EmailJS Template Check Karo

1. **EmailJS Dashboard**: https://dashboard.emailjs.com/
2. **Email Templates** → `template_8ywinql` kholo
3. **Template Content** mein yeh variables add karo:

```
Subject: New {{form_type}}

=== FORM SUBMISSION ===

Form Type: {{form_type}}
Company Name: {{company_name}}
Contact Person: {{contact_person}}
Email: {{email}}
Phone: {{phone}}
Sponsorship Level: {{sponsorship_level}}
Website URL: {{website_url}}
Company Info: {{company_info}}

---
Reply To: {{reply_to}}
```

### Step 2: Template Settings

Template settings mein:
- **To Email**: `ashishpimple346@gmail.com` (ya `{{to_email}}` use karo)
- **From Name**: `{{form_type}}`
- **Reply To**: `{{reply_to}}`

### Step 3: Template Publish Karo

1. Template ko **"Publish"** karo
2. Save karo

### Step 4: Service Check Karo

1. **Email Services** → `service_az6v0qh` kholo
2. Status **"Active"** hona chahiye
3. Agar Gmail use kar rahe ho:
   - **"Reconnect"** button click karo
   - Sab permissions grant karo

### Step 5: Server Restart

```bash
npm start
```

### Step 6: Test Karo

1. Form fill karo
2. Submit karo
3. Browser console check karo (F12)
4. Detailed error message dikhega

## Important Notes

- Template variables **exact match** karna chahiye
- Template **published** hona chahiye
- Service **active** hona chahiye
- `.env` file sahi hona chahiye

## Browser Console Mein Check Karein

Console mein yeh dikhega:
- `EmailJS Configuration:` - Credentials loaded hain ya nahi
- `Sending email with params:` - Kya data bhej rahe ho
- `Error details:` - Exact error kya hai

## Common Errors

1. **Template not found**: Template ID galat hai
2. **Service not found**: Service ID galat hai  
3. **Invalid template variables**: Template mein variables match nahi kar rahe
4. **Service not connected**: Gmail service disconnect hai

## Still Not Working?

Browser console mein full error message share karo, main fix kar dunga.



