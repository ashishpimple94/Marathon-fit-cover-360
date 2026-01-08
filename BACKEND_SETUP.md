# Backend Setup Guide - Node.js + Nodemailer

## ✅ Benefits
- **Completely FREE** - No subscription needed
- **Unlimited emails** - No limits
- **Full control** - Custom email templates
- **Reliable** - Direct Gmail SMTP

## 📋 Prerequisites
- Node.js installed (v14 or higher)
- Gmail account with App Password

## 🚀 Setup Steps

### Step 1: Install Backend Dependencies

```bash
cd server
npm install
```

### Step 2: Create .env File

`server` folder mein `.env` file create karo:

```env
GMAIL_USER=shubham@fitcover360.com
GMAIL_APP_PASSWORD=kwhk vekc ojzi zrsk
PORT=5000
```

### Step 3: Start Backend Server

```bash
cd server
npm start
```

Ya development mode mein (auto-restart):

```bash
npm run dev
```

Server `http://localhost:5000` par start hoga.

### Step 4: Update Frontend .env (Optional)

Agar backend different port par hai, to frontend `.env` mein add karo:

```env
REACT_APP_API_URL=http://localhost:5000
```

### Step 5: Start Frontend

```bash
npm start
```

## 📧 Email Configuration

### Gmail App Password (Already Have)
- App Password: `kwhk vekc ojzi zrsk`
- Email: `shubham@fitcover360.com`

### Recipient Email
- All emails will be sent to: `shubham@fitcover360.com`

## 🔧 API Endpoints

Backend server provides these endpoints:

- `POST /api/volunteer` - Volunteer Registration
- `POST /api/bulk-registration` - Bulk Registration
- `POST /api/sponsorship` - Sponsorship Inquiry
- `POST /api/pacer` - Pacer & Ambassador
- `POST /api/contact` - Contact Us
- `GET /api/health` - Health check

## 🧪 Testing

1. **Backend Health Check**:
   ```bash
   curl http://localhost:5000/api/health
   ```

2. **Test Form Submission**:
   - Fill any form on website
   - Submit
   - Check email inbox

## 🐛 Troubleshooting

### Issue: "Cannot connect to backend"
**Solution**: Make sure backend server is running on port 5000

### Issue: "SMTP Error"
**Solution**: 
- Check Gmail App Password is correct
- Verify 2-Step Verification is enabled
- Check `.env` file in server folder

### Issue: "CORS Error"
**Solution**: Backend already has CORS enabled, but if issue persists:
- Check backend is running
- Verify API URL in frontend

## 📁 Project Structure

```
project/
├── server/              # Backend server
│   ├── server.js       # Main server file
│   ├── package.json    # Dependencies
│   └── .env           # Environment variables
├── src/
│   └── services/
│       └── emailService.js  # Updated to use backend API
└── package.json        # Frontend dependencies
```

## 🚀 Production Deployment

### Option 1: Same Server
- Deploy backend and frontend on same server
- Update `REACT_APP_API_URL` to production URL

### Option 2: Separate Servers
- Deploy backend on one server
- Deploy frontend on another
- Update API URL in frontend

### Option 3: Heroku/Railway/Render
- Deploy backend to cloud platform
- Update frontend API URL
- Set environment variables

## ✅ Verification

1. Backend server running: `http://localhost:5000/api/health`
2. Frontend can connect to backend
3. Forms submit successfully
4. Emails received in inbox

## 🎉 Done!

Ab sabhi forms backend se emails bhejenge - completely free aur unlimited!

