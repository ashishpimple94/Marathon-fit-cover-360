# EmailJS Public Key Kaise Find Karein

## Step 1: EmailJS Dashboard Kholo
1. https://dashboard.emailjs.com/ par jao
2. Apne account se login karo

## Step 2: Public Key Find Karo
1. Left menu mein **"Account"** par click karo
2. **"General"** tab par jao
3. **"Public Key"** section mein apna Public Key dikhega
4. Woh key copy karo (example: `abcdefghijklmnop`)

## Step 3: .env File Mein Add Karo

`.env` file kholo aur `YOUR_PUBLIC_KEY` ko replace karo:

```env
REACT_APP_EMAILJS_SERVICE_ID=service_az6v0qh
REACT_APP_EMAILJS_TEMPLATE_ID=template_8ywinql
REACT_APP_EMAILJS_PUBLIC_KEY=YOUR_ACTUAL_PUBLIC_KEY_HERE
```

## Example:
Agar aapka Public Key `xyz123abc456` hai, to:

```env
REACT_APP_EMAILJS_SERVICE_ID=service_az6v0qh
REACT_APP_EMAILJS_TEMPLATE_ID=template_8ywinql
REACT_APP_EMAILJS_PUBLIC_KEY=xyz123abc456
```

## Important Notes:
- ✅ Service ID: `service_az6v0qh` (already added)
- ✅ Template ID: `template_8ywinql` (already added)
- ⚠️ Public Key: Abhi add karna hai

## After Adding Public Key:
1. Server restart karo: `npm start`
2. Form submit karke test karo
3. Email `ashishpimple346@gmail.com` par aana chahiye

