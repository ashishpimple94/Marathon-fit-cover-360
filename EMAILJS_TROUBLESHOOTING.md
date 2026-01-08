# EmailJS Troubleshooting Guide

## Error: "Email sending failed: EmailJSResponseStatus"

Yeh error aata hai jab EmailJS template ya service properly configured nahi hai.

### Step 1: Check EmailJS Dashboard

1. **EmailJS Dashboard kholo**: https://dashboard.emailjs.com/
2. **Email Services** check karo:
   - Service status "Active" hona chahiye
   - Service properly connected hona chahiye
   - Agar Gmail use kar rahe ho, to re-authenticate karo

3. **Email Templates** check karo:
   - Template published hona chahiye
   - Template ID sahi hona chahiye: `template_8ywinql`

### Step 2: Verify Template Variables

EmailJS template mein yeh variables hona chahiye:

**For Sponsorship Form:**
- `{{form_type}}`
- `{{company_name}}`
- `{{contact_person}}`
- `{{email}}`
- `{{phone}}`
- `{{sponsorship_level}}`
- `{{website_url}}`
- `{{company_info}}`
- `{{to_email}}`
- `{{reply_to}}`

**Template Example:**
```
Subject: New {{form_type}}

Form Type: {{form_type}}
Company Name: {{company_name}}
Contact Person: {{contact_person}}
Email: {{email}}
Phone: {{phone}}
Sponsorship Level: {{sponsorship_level}}
Website URL: {{website_url}}
Company Info: {{company_info}}

Reply To: {{reply_to}}
```

### Step 3: Check Browser Console

Browser console mein detailed error dikhega:
- Error status code
- Error message
- Template parameters

### Step 4: Common Issues & Solutions

#### Issue 1: Template Variables Don't Match
**Solution**: EmailJS template mein exact same variable names use karo jo code mein bheje ja rahe hain.

#### Issue 2: Template Not Published
**Solution**: EmailJS dashboard mein template ko "Publish" karo.

#### Issue 3: Service Not Connected
**Solution**: 
- Email Services → Service ko click karo
- "Reconnect" button click karo
- Permissions grant karo

#### Issue 4: Wrong Service/Template ID
**Solution**: 
- `.env` file check karo
- Service ID: `service_az6v0qh`
- Template ID: `template_8ywinql`
- Public Key: `zaTr8HLWY7fyzGJ5b`

### Step 5: Test EmailJS Setup

1. EmailJS Dashboard → "Test" section
2. Manual test email bhejo
3. Agar test email kaam kare, to template sahi hai
4. Agar test email fail ho, to service issue hai

### Step 6: Check EmailJS Template Settings

Template settings mein:
- **To Email**: `ashishpimple346@gmail.com` ya `{{to_email}}`
- **From Name**: `{{form_type}}`
- **Reply To**: `{{reply_to}}`

### Quick Fix Checklist

- [ ] Service ID sahi hai: `service_az6v0qh`
- [ ] Template ID sahi hai: `template_8ywinql`
- [ ] Public Key sahi hai: `zaTr8HLWY7fyzGJ5b`
- [ ] Service "Active" status mein hai
- [ ] Template "Published" hai
- [ ] Template variables match kar rahe hain
- [ ] Server restart kiya hai after `.env` update

### Still Not Working?

1. Browser console mein full error check karo
2. EmailJS dashboard mein service logs check karo
3. EmailJS support se contact karo: support@emailjs.com



