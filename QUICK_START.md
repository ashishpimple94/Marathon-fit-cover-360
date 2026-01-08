# Quick Start Guide - Backend Server

## ✅ Port Fixed!

Port 5000 already in use tha, isliye **port 5001** use kar rahe hain.

## 🚀 Start Backend Server

```bash
cd server
npm start
```

Server `http://localhost:5001` par start hoga.

## 🚀 Start Frontend (New Terminal)

```bash
npm start
```

## ✅ Verification

1. **Backend Health Check**:
   - Browser mein: `http://localhost:5001/api/health`
   - Ya terminal mein: `curl http://localhost:5001/api/health`
   - Response: `{"status":"OK","message":"Server is running"}`

2. **Test Form Submission**:
   - Website par koi bhi form fill karo
   - Submit karo
   - Email `shubham@fitcover360.com` par aana chahiye

## 📧 Email Configuration

- **From**: `shubham@fitcover360.com`
- **To**: `shubham@fitcover360.com`
- **SMTP**: Hostinger Mail (Recommended) or Gmail

## 🔧 Port Change

Agar port 5001 bhi use ho, to:

1. **Different port use karo**:
   ```bash
   # server/.env file mein
   PORT=5002
   ```

2. **Frontend update karo**:
   ```bash
   # .env file mein
   REACT_APP_API_URL=http://localhost:5002
   ```

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Port 5001 free karo
lsof -ti:5001 | xargs kill -9
```

### Backend Not Starting
```bash
cd server
npm install
npm start
```

### Frontend Can't Connect
- Check backend is running
- Verify port number (5001)
- Check browser console for errors

## ✅ Success!

Agar backend start ho gaya aur health check kaam kar raha hai, to sab kuch ready hai!

