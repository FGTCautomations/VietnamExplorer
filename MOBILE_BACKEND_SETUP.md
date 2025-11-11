# Mobile App - Backend Server Setup

Your Leo Loves Travel Android app requires a backend server for some advanced features like the **Story Teller**.

## Features That Work WITHOUT Backend:
✅ Browse destinations
✅ View attractions
✅ See restaurants
✅ View festivals
✅ Save favorites
✅ Itinerary management
✅ Language switching
✅ Offline mode

## Features That NEED Backend:
❌ Story Teller (AI narration)
❌ Camera recognition
❌ Real-time chat

---

## Setup Backend for Mobile (Development)

### Step 1: Find Your Computer's IP Address

**On Windows:**
```bash
ipconfig
```
Look for "IPv4 Address" under your WiFi adapter (e.g., `192.168.1.100`)

**On Mac/Linux:**
```bash
ifconfig
```
or
```bash
ip addr show
```

### Step 2: Start Your Backend Server

Open a new terminal in your VietnamExplorer folder:

```bash
npm run dev
```

The server will start on `http://localhost:5000`

### Step 3: Configure Mobile App to Connect

1. Open: `client/src/lib/apiConfig.ts`

2. Change this line:
```typescript
const DEVELOPMENT_SERVER = 'http://192.168.1.100:5000';
```

Replace `192.168.1.100` with YOUR computer's IP address from Step 1.

3. Rebuild and sync the app:
```bash
npm run mobile:sync
```

4. Run the app again in Android Studio (green play button ▶)

### Step 4: Ensure Same Network

**IMPORTANT:** Your phone/emulator and computer must be on the SAME WiFi network!

---

## Testing Backend Connection

In the mobile app, try using the Story Teller feature:
1. Navigate to Stories tab
2. Enter a location
3. Click "Discover Stories"

If it works, you'll see AI-generated stories! If not, check:
- ✓ Backend server is running (`npm run dev`)
- ✓ IP address in `apiConfig.ts` is correct
- ✓ Computer and device are on same WiFi
- ✓ Windows Firewall allows port 5000

---

## Allow Firewall (Windows)

If connection fails, allow Node.js through firewall:

1. Search "Windows Defender Firewall"
2. Click "Allow an app through firewall"
3. Find "Node.js" and check both "Private" and "Public"
4. Or add a rule for port 5000

---

## For Production Deployment

When ready to deploy:

1. Deploy your backend to a cloud service (Render, Railway, Fly.io, etc.)
2. Update `PRODUCTION_SERVER` in `apiConfig.ts` with your deployed URL
3. Build production APK
4. App will automatically use production server!

---

## Quick Disable Backend Features

If you don't need Story Teller right now, the app will work fine without the backend!
Just skip these features and enjoy all the destination browsing, restaurants, and other features that work directly with Supabase.

The Story Teller will show an error message if backend isn't available - that's normal!
