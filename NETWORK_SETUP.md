# Local Network Access Setup

## Steps to access website on local network:

### 1. Start the development server
```bash
npm start
```

### 2. Find your local IP address
**Windows:**
```cmd
ipconfig
```
Look for "IPv4 Address" under your active network adapter (usually starts with 192.168.x.x or 10.x.x.x)

**Example:** 192.168.1.100

### 3. Access from other devices
Open browser on any device connected to the same WiFi network and go to:
```
http://YOUR_IP_ADDRESS:3000
```
**Example:** http://192.168.1.100:3000

### 4. Firewall Settings (if needed)
If still not accessible, you may need to:

**Windows Firewall:**
1. Open Windows Defender Firewall
2. Click "Allow an app or feature through Windows Defender Firewall"
3. Click "Change Settings" then "Allow another app"
4. Browse and select Node.js or allow port 3000

**Alternative - Disable firewall temporarily:**
1. Open Windows Defender Firewall
2. Click "Turn Windows Defender Firewall on or off"
3. Temporarily turn off for Private networks only
4. Test access, then turn firewall back on

### 5. Router Settings (if needed)
Some routers block device-to-device communication:
1. Access router admin panel (usually 192.168.1.1 or 192.168.0.1)
2. Look for "AP Isolation" or "Client Isolation" 
3. Disable it if enabled

### 6. Alternative Method - Use ngrok (if above doesn't work)
```bash
# Install ngrok globally
npm install -g ngrok

# In another terminal, after starting your app
ngrok http 3000
```
This will give you a public URL that works from anywhere.

## Troubleshooting:

### Common Issues:
1. **Connection refused** - Check if server is running on 0.0.0.0:3000
2. **Timeout** - Check firewall settings
3. **Wrong IP** - Make sure you're using the correct local IP address
4. **Different network** - Ensure both devices are on same WiFi network

### Quick Test:
1. On the same computer, try: http://localhost:3000 (should work)
2. On the same computer, try: http://YOUR_IP:3000 (should work)
3. On another device, try: http://YOUR_IP:3000 (should work if configured correctly)