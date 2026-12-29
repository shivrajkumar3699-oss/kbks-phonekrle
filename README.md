# KBKS PHONEKRLE (Kabhi Bhi Kahi Se Phone Karle)

Lightweight Voice & Video Calling PWA built with Node.js, Express, WebSockets, PostgreSQL (Neon / Supabase), and WebRTC (Google STUN + Metered TURN).

## Features
- **Sign Up & Login:** Username + password account stored permanently in PostgreSQL (if you delete/reinstall the app, simply Login again).
- **Username Search & Friend Requests:** Search any user by username, send friend request, accept/decline.
- **Voice & Video Calls (No SIM required):** Works over Jio/Airtel mobile internet or Wi-Fi anywhere via WebRTC.
- **Installable Mobile App (PWA):** Open the Render HTTPS link in mobile Chrome/Safari and tap **Install** / **Add to Home Screen**.

## Free Deployment Guide (Neon/Supabase + Render)

### Step 1: Free Permanent Database (Neon or Supabase)
1. Create a free account at [neon.tech](https://neon.tech) (recommended, instant setup) or [supabase.com](https://supabase.com).
2. Create a new project and copy the **PostgreSQL Connection String** (`postgresql://...`).

### Step 2: Deploy Backend + App on Render
1. Push this folder (`kbks-phonekrle`) to a GitHub repository.
2. Go to [dashboard.render.com](https://dashboard.render.com) -> **New +** -> **Web Service** -> connect your GitHub repo.
3. Settings:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free
4. Under **Environment Variables**, add:
   - `DATABASE_URL` = your Neon/Supabase PostgreSQL connection string
   - `JWT_SECRET` = any random long secret string
5. Click **Create Web Service**. Once live, open your `https://....onrender.com` URL on both phones!

### Step 3 (Optional, Recommended for Jio-to-Jio calls): Free Metered TURN Key
The app already includes free Google STUN and Metered OpenRelay fallback. If OpenRelay is busy, get a free TURN API key at [metered.ca](https://www.metered.ca/tools/openrelay/) and add these two Environment Variables in Render:
- `METERED_DOMAIN` = `your-app.metered.live`
- `METERED_API_KEY` = `your-api-key`
