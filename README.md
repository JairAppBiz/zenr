# Just Go. 🚀

> Stop thinking. Start doing.

The anti-procrastination app that adapts to how you actually work. Built with React + Vite.

---

## What's in this repo

```
just-go/
├── public/
│   └── favicon.svg
├── src/
│   ├── App.jsx        ← The entire app
│   ├── index.css      ← Global reset
│   └── main.jsx       ← React entry point
├── .env.example       ← Copy this to .env.local
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

---

## ─────────────────────────────────────────
## STEP 1 — Install tools (one-time setup)
## ─────────────────────────────────────────

### 1a. Install Node.js
Go to https://nodejs.org and download the **LTS** version. Install it.

To verify it worked, open Terminal and run:
```
node -v
```
You should see something like `v20.11.0`

### 1b. Install Git
Go to https://git-scm.com/downloads and install Git.

To verify:
```
git --version
```

### 1c. Install VS Code (optional but recommended)
https://code.visualstudio.com — makes editing code much easier.

---

## ─────────────────────────────────────────
## STEP 2 — Set up your project locally
## ─────────────────────────────────────────

### 2a. Create a folder and put all the files in it

Put all these files exactly as they are in a folder called `just-go` on your computer.
The folder structure should match what's shown above.

### 2b. Open Terminal in that folder

**Mac:** Right-click the folder in Finder → "New Terminal at Folder"
**Windows:** Shift+right-click → "Open PowerShell window here"

### 2c. Install dependencies
```
npm install
```
This downloads React, Vite, and all required packages into a `node_modules` folder.

### 2d. Set up your environment variables
```
cp .env.example .env.local
```
Then open `.env.local` and paste in your Anthropic API key.

**To get an Anthropic API key:**
1. Go to https://console.anthropic.com/
2. Sign up / log in
3. Click "API Keys" in the left sidebar
4. Click "Create Key"
5. Copy the key and paste it into `.env.local`:
   ```
   VITE_ANTHROPIC_API_KEY=sk-ant-...your-key-here...
   ```

> ⚠️ IMPORTANT: The API key is only needed for the "Tiny Win" micro-step AI feature.
> The rest of the app works without it. Never share your .env.local file or commit it to git.

### 2e. Run the app locally
```
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in Xms

  ➜  Local:   http://localhost:5173/
```

Open http://localhost:5173 in your browser. The app is running! 🎉

---

## ─────────────────────────────────────────
## STEP 3 — Push to GitHub
## ─────────────────────────────────────────

Vercel deploys directly from GitHub, so you need to get your code there first.

### 3a. Create a GitHub account
Go to https://github.com and sign up (free).

### 3b. Create a new repository
1. Click the **"+"** button in the top right → "New repository"
2. Name it `just-go`
3. Set it to **Private** (recommended while testing)
4. Do NOT check "Add a README" — you already have one
5. Click **"Create repository"**

### 3c. Connect your local folder to GitHub

In your terminal (inside the just-go folder), run these commands one by one:

```bash
git init
git add .
git commit -m "Initial commit — Just Go app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/just-go.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

GitHub will ask for your username and password. For the password, you need a **Personal Access Token** (not your GitHub password):
1. Go to https://github.com/settings/tokens
2. Click "Generate new token (classic)"
3. Give it a name, check the "repo" checkbox
4. Click Generate and copy the token
5. Use that as your password when git asks

✅ Refresh your GitHub repo page — your code should be there!

---

## ─────────────────────────────────────────
## STEP 4 — Deploy to Vercel (go live!)
## ─────────────────────────────────────────

### 4a. Create a Vercel account
Go to https://vercel.com and sign up with your GitHub account. This links them automatically.

### 4b. Import your project
1. On the Vercel dashboard, click **"Add New Project"**
2. You'll see your GitHub repos listed — click **"Import"** next to `just-go`
3. Vercel will auto-detect it's a Vite project
4. Leave all settings as default

### 4c. Add your environment variable
Before clicking Deploy:
1. Expand **"Environment Variables"**
2. Add:
   - **Name:** `VITE_ANTHROPIC_API_KEY`
   - **Value:** your API key (the `sk-ant-...` one)
3. Click **"Add"**

### 4d. Deploy!
Click the big **"Deploy"** button.

Vercel will build and deploy your app. In about 60 seconds you'll get a live URL like:
```
https://just-go-yourname.vercel.app
```

🎉 **Your app is live and accessible to anyone with the link!**

---

## ─────────────────────────────────────────
## STEP 5 — Test it on your phone
## ─────────────────────────────────────────

Open the Vercel URL on your phone. The app is already mobile-optimized.

To add it to your home screen:
- **iPhone:** Tap the Share icon → "Add to Home Screen"
- **Android:** Tap the 3-dot menu → "Add to Home Screen"

It'll work like a native app — no app store needed.

---

## ─────────────────────────────────────────
## STEP 6 — Share with beta testers
## ─────────────────────────────────────────

Just send people your Vercel URL. That's it.

Each person's data is stored in their own browser's localStorage — no account or login needed.
This is perfect for early testing since there's nothing to sign up for.

---

## ─────────────────────────────────────────
## STEP 7 — Making changes and redeploying
## ─────────────────────────────────────────

Whenever you make changes to the code:

```bash
git add .
git commit -m "describe what you changed"
git push
```

Vercel auto-detects the push and **redeploys automatically**. Your live URL updates in ~30 seconds.

---

## ─────────────────────────────────────────
## STEP 8 — Custom domain (optional)
## ─────────────────────────────────────────

When you're ready for a real domain (e.g. `justgoapp.com`):

1. Buy a domain at Namecheap, Google Domains, or Cloudflare Domains (~$12/year)
2. In Vercel: go to your project → Settings → Domains
3. Add your domain
4. Vercel will give you DNS records to paste into your domain registrar
5. Takes ~10 minutes to go live

---

## ─────────────────────────────────────────
## COSTS
## ─────────────────────────────────────────

| Service       | Cost         | Notes                              |
|---------------|-------------|-------------------------------------|
| Vercel        | Free         | Up to 100GB bandwidth/month        |
| GitHub        | Free         | Private repos included             |
| Anthropic API | ~$0.01/user  | Only charged for Tiny Win feature  |
| Domain        | ~$12/year    | Optional                           |

**Total to start: $0**
The Anthropic API only costs money when someone uses the "Fear of failing" mode and clicks "Break into tiny steps." At current pricing, 1,000 users doing this once costs roughly $1–2.

---

## ─────────────────────────────────────────
## WHAT'S NEXT (when you're ready to scale)
## ─────────────────────────────────────────

When you want to grow beyond local storage (real user accounts, data sync across devices):

1. **Auth + Database:** Add [Supabase](https://supabase.com) (free tier is generous)
   - Users sign in with email/Google
   - Tasks and logs sync to a real database
   - Takes ~1 day to add

2. **Analytics:** Add [Plausible](https://plausible.io) or [PostHog](https://posthog.com) to see how people use the app

3. **Payments:** Add [Stripe](https://stripe.com) when you want to charge for premium features

But for now — **just ship it.** You can iterate from here.

---

## Running locally

```bash
npm install      # first time only
npm run dev      # start dev server
npm run build    # build for production
npm run preview  # preview production build locally
```
