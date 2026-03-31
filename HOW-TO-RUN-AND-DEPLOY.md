# Maple Trades Co. — How It Works & How to Deploy

## What This Project Is

This is a 14-page demo website for a fake plumbing business called Maple Trades Co.
It's built with Next.js (a web framework) and Tailwind CSS (a styling system).
You can use this as a live demo to show prospects what you can build for them.

---

## How to Run It Locally (On Your Computer)

### Step 1: Open your terminal
- On Windows: search for "Terminal" or "Command Prompt" in Start menu
- On Mac: search for "Terminal" in Spotlight

### Step 2: Navigate to the project folder
```
cd C:\Users\chase\OneDrive\Desktop\practice\maple-trades-growth
```

### Step 3: Start the development server
```
npm run dev
```

### Step 4: Open your browser
Go to: http://localhost:3000

That's it. The site is now running on your computer.
To stop it, go back to the terminal and press Ctrl+C.

---

## How to Deploy to Vercel (Put It Live on the Internet)

### Step 1: Create a GitHub account (if you don't have one)
Go to https://github.com and sign up. It's free.

### Step 2: Push this project to GitHub
In your terminal (inside the project folder):
```
git init
git add .
git commit -m "Initial commit - Maple Trades Growth demo"
```
Then create a new repository on GitHub (click the "+" icon > "New repository").
Name it "maple-trades-demo". Leave it public. Don't add a README.
Follow the instructions GitHub gives you to push, which will look like:
```
git remote add origin https://github.com/YOUR-USERNAME/maple-trades-demo.git
git branch -M main
git push -u origin main
```

### Step 3: Connect to Vercel
1. Go to https://vercel.com and sign up with your GitHub account
2. Click "Add New Project"
3. Select your "maple-trades-demo" repository
4. Vercel auto-detects Next.js — just click "Deploy"
5. Wait 1-2 minutes. Done. You get a live URL like: maple-trades-demo.vercel.app

### Step 4: Add environment variables in Vercel
1. In Vercel, go to your project > Settings > Environment Variables
2. Add these three:
   - NEXT_PUBLIC_GHL_WEBHOOK = (your real GoHighLevel webhook URL)
   - NEXT_PUBLIC_GA4_ID = (your Google Analytics ID, like G-XXXXXXXXXX)
   - NEXT_PUBLIC_CHAT_WIDGET_ID = (your GHL chat widget ID)
3. Click "Redeploy" for changes to take effect

### Step 5: Connect a custom domain (optional)
1. In Vercel > Settings > Domains
2. Add your domain (e.g., mapletrades.ca)
3. Vercel gives you DNS records to add at your domain registrar
4. SSL certificate is automatic and free

---

## How the Contact Form Works

1. A visitor fills out the form on the /contact page
2. When they click "Send Message", the form data is sent as a POST request
   to the webhook URL stored in your .env.local file
3. Right now, it points to a placeholder URL (so submissions will "fail" — that's normal)
4. When you set up GoHighLevel:
   - Create a webhook in GHL > Automation > Workflows
   - Copy the webhook URL
   - Replace the placeholder in .env.local (locally) or Vercel env vars (live)
   - Form submissions will then flow into GHL as new contacts/leads

---

## How to Connect GoHighLevel Chat Widget

1. In GoHighLevel, go to Sites > Chat Widget
2. Copy the script tag they give you
3. Open app/layout.js in the project
4. Find this comment:
   /* GHL CHAT WIDGET — replace this comment with the script tag... */
5. Replace that entire comment with the script tag from GHL
6. Save and redeploy

---

## How to Connect Google Analytics

1. Create a GA4 property at https://analytics.google.com
2. Get your Measurement ID (looks like G-XXXXXXXXXX)
3. Add it as NEXT_PUBLIC_GA4_ID in your .env.local or Vercel env vars
4. In app/layout.js, replace the GA4 comment with the standard GA4 script tag

---

## Project Structure (What's What)

```
maple-trades-growth/
├── app/              <- All the pages live here
│   ├── page.js       <- Homepage (localhost:3000/)
│   ├── layout.js     <- Wraps every page (nav, footer, fonts)
│   ├── services/     <- Service pages
│   ├── about/        <- About page
│   ├── contact/      <- Contact form page
│   ├── blog/         <- Blog pages
│   └── locations/    <- Location SEO pages
├── components/       <- Reusable building blocks (nav, footer, cards, etc.)
├── lib/              <- Data files (schema, blog posts)
├── public/           <- Static files (images, etc.)
├── .env.local        <- Secret config (webhook URLs) — never share this
├── .env.example      <- Template showing what env vars are needed
└── tailwind.config.js <- Design system (colors, fonts, spacing)
```

---

## Quick Reference

| Action | Command |
|--------|---------|
| Start dev server | `npm run dev` |
| Stop dev server | Ctrl+C in terminal |
| Build for production | `npm run build` |
| View site | http://localhost:3000 |

| Page | URL |
|------|-----|
| Homepage | / |
| Services | /services |
| Emergency Plumbing | /services/emergency-plumbing |
| Drain Cleaning | /services/drain-cleaning |
| Water Heaters | /services/water-heaters |
| Pipe Repair | /services/pipe-repair |
| Fixture Installation | /services/fixture-installation |
| About | /about |
| Contact | /contact |
| Blog | /blog |
| Newmarket | /locations/newmarket-plumber |
| Aurora | /locations/aurora-plumber |
| Bradford | /locations/bradford-plumber |
