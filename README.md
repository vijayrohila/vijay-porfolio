# Vijay Kumar – Portfolio

Next.js 15 site. Content lives in `app/page.js`, styles in `app/globals.css`.
Photo and resume are in `public/` (replace `public/Vijay_Kumar_Resume.pdf` whenever your resume changes).

## Run locally

    npm install
    npm run dev

Open http://localhost:3000

## Deploy to Vercel (option 1: GitHub, recommended)

1. Create a new repository on GitHub (for example `portfolio`) and push this folder to it:

       git init
       git add .
       git commit -m "Portfolio"
       git branch -M main
       git remote add origin https://github.com/<your-username>/portfolio.git
       git push -u origin main

2. Go to https://vercel.com/new, sign in with GitHub, pick the repository and click Deploy.
   Vercel detects Next.js automatically; no settings to change.
3. Every later `git push` redeploys the site.

## Deploy to Vercel (option 2: command line)

    npm install -g vercel
    vercel          # first time: log in, accept the defaults
    vercel --prod   # publish to your production URL

## Custom name

In Vercel → Project → Settings → Domains you can change the address to something like
`vijaykumar.vercel.app` (if free) or connect your own domain.
