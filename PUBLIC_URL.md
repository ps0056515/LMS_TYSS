# Making the Training Platform Public (Shareable URL)

Use one of these methods to get a public URL you can share.

---

## Method 1: LocalTunnel (No signup)

### 1. Build and start the app

```powershell
cd C:\Projects\training-platformv0.1
.\go-public.ps1
```

Or manually: `cd frontend` -> `npm run build` -> `cd ..\backend` -> `npm start`

### 2. Expose (new terminal)

```powershell
npx localtunnel --port 5000
```

Share the URL you get (e.g. `https://xyz.loca.lt`). First visit may show "Click to Continue" - click it to proceed.

---

## Method 2: Cloudflare Quick Tunnel (No signup)

### 1. Install cloudflared

```powershell
winget install Cloudflare.cloudflared
```

### 2. Build and start (see above), then run:

```powershell
cloudflared tunnel --url http://localhost:5000
```

Share the `https://xxx.trycloudflare.com` URL.

---

## Method 3: ngrok (Requires free signup)

1. Sign up at [ngrok.com](https://ngrok.com)
2. Get your token: [dashboard.ngrok.com/get-started/your-authtoken](https://dashboard.ngrok.com/get-started/your-authtoken)
3. Run: `ngrok config add-authtoken YOUR_TOKEN`
4. Run: `ngrok http 5000`

---

## Important notes

| Item | Notes |
|------|--------|
| **Backend serves frontend** | The backend serves the built React app when `frontend/build` exists. One URL for everything. |
| **API base** | Frontend uses relative `/api`, so it works with any public URL. |
| **Secrets** | Do not commit `.env` or expose keys. Use env vars for `ANTHROPIC_API_KEY` etc. |
| **HTTPS** | LocalTunnel, Cloudflare, and ngrok all provide HTTPS. |

---

## Quick one-liner (after build)

```powershell
# Terminal 1
cd C:\Projects\training-platformv0.1\backend; npm start

# Terminal 2 - pick one (no signup):
npx localtunnel --port 5000
# or
cloudflared tunnel --url http://localhost:5000
```
