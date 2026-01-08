# Verify EmailJS Configuration

## Current Configuration ✅

```env
REACT_APP_EMAILJS_SERVICE_ID=service_g4btlfo
REACT_APP_EMAILJS_TEMPLATE_ID=template_p3u9mao
REACT_APP_EMAILJS_PUBLIC_KEY=zaTr8HLWY7fyzGJ5b
```

## Verification Steps

### 1. EmailJS Dashboard Check

1. **Go to**: https://dashboard.emailjs.com/
2. **Email Services** → Find `service_g4btlfo`:
   - ✅ Status should be **"Active"**
   - ✅ Service type should be **"SMTP"**
   - ✅ SMTP settings should be:
     - Host: `smtp.gmail.com`
     - Port: `587`
     - Username: `ashishpimple346@gmail.com`
     - Secure: **TLS**

3. **Email Templates** → Find `template_p3u9mao`:
   - ✅ Status should be **"Published"**
   - ✅ Template should have `{{form_data_json}}` variable
   - ✅ To Email: `ashishpimple346@gmail.com`

### 2. Test Email from Dashboard

1. EmailJS Dashboard → Email Services → `service_g4btlfo`
2. Click **"Test"** button
3. Email should arrive at `ashishpimple346@gmail.com`
4. If test email works, service is configured correctly

### 3. Browser Console Check

1. Open browser console (F12)
2. Look for:
   ```
   EmailJS Configuration: {
     SERVICE_ID: "service_g4btlfo",
     TEMPLATE_ID: "template_p3u9mao",
     PUBLIC_KEY: "zaTr..."
   }
   ```
3. If you see this, credentials are loaded correctly

### 4. Form Submission Test

1. Fill out any form (Get Involved or Contact Us)
2. Submit the form
3. Check browser console for:
   - `Sending email with params:` - Should show form data
   - `Email sent successfully:` - Success message
   - `Email sending failed:` - Error message (if any)

### 5. Common Issues & Fixes

#### Issue: Service Not Active
**Fix**: EmailJS Dashboard → Email Services → `service_g4btlfo` → Make sure status is "Active"

#### Issue: Template Not Published
**Fix**: EmailJS Dashboard → Email Templates → `template_p3u9mao` → Click "Publish"

#### Issue: SMTP Credentials Wrong
**Fix**: 
- Check Gmail App Password: `kwhk vekc ojzi zrsk`
- Verify SMTP settings in EmailJS dashboard
- Make sure 2-Step Verification is enabled on Gmail

#### Issue: Template Variables Missing
**Fix**: Template should have `{{form_data_json}}` variable

#### Issue: Server Not Restarted
**Fix**: 
```bash
npm start
```
Stop and restart the server after `.env` file changes

### 6. Quick Test

1. **Test from Dashboard**:
   - EmailJS Dashboard → Services → `service_g4btlfo` → Test
   - If email arrives, service is working ✅

2. **Test from Form**:
   - Fill form → Submit
   - Check console for errors
   - Check email inbox

### 7. Still Not Working?

Share these details:
1. Browser console output (F12)
2. EmailJS dashboard service status
3. Test email from dashboard works or not
4. Any error messages



