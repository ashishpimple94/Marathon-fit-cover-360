# Setup SMTP Service in EmailJS (Fix Gmail Authentication Error)

## Problem
Error: `Gmail_API: Request had insufficient authentication scopes`

## Solution: Use SMTP Service Instead

SMTP service zyada reliable hai aur authentication scope issues nahi aate.

### Step 1: Get Gmail App Password (Already Have)

Aapke paas already hai: `kwhk vekc ojzi zrsk`

### Step 2: Create SMTP Service in EmailJS

1. **EmailJS Dashboard**: https://dashboard.emailjs.com/
2. **Email Services** → **"Add New Service"**
3. **Service Type**: **"SMTP"** choose karo (Gmail OAuth nahi)
4. **Service Settings**:
   - **Service Name**: `Gmail SMTP`
   - **SMTP Server**: `smtp.gmail.com`
   - **SMTP Port**: `587`
   - **SMTP Username**: `ashishpimple346@gmail.com`
   - **SMTP Password**: `kwhk vekc ojzi zrsk` (App Password)
   - **Secure Connection**: **TLS**
5. **"Save"** karo

### Step 3: Copy New Service ID

1. Service save hone ke baad
2. Service list mein naya service dikhega
3. Service ID copy karo (format: `service_xxxxx`)
4. **Important**: Yeh naya Service ID hoga, purana `service_az6v0qh` nahi

### Step 4: Update .env File

Naya Service ID milne ke baad, `.env` file mein update karo:

```env
REACT_APP_EMAILJS_SERVICE_ID=NEW_SERVICE_ID_HERE
REACT_APP_EMAILJS_TEMPLATE_ID=template_p3u9mao
REACT_APP_EMAILJS_PUBLIC_KEY=zaTr8HLWY7fyzGJ5b
```

### Step 5: Server Restart

```bash
npm start
```

### Step 6: Test

Form submit karke test karo. Ab error nahi aana chahiye.

## Why SMTP is Better

- ✅ No authentication scope issues
- ✅ More reliable
- ✅ Works consistently
- ✅ Easier to set up
- ✅ No OAuth re-authentication needed

## Important Notes

- **Old Service**: `service_az6v0qh` (Gmail OAuth) - Yeh delete kar sakte ho ya rehne do
- **New Service**: SMTP service use karo
- **Template**: Same `template_p3u9mao` use karega
- **Public Key**: Same `zaTr8HLWY7fyzGJ5b` use karega

## Troubleshooting

### If SMTP Service Fails

1. **Check App Password**: Make sure app password sahi hai
2. **Check 2-Step Verification**: Gmail account mein 2-step verification enabled hona chahiye
3. **Check Port**: Port `587` use karo (TLS)
4. **Check Username**: Full email address use karo

### Still Having Issues?

1. EmailJS Dashboard → Service logs check karo
2. Browser console mein detailed error check karo
3. Gmail account settings check karo



