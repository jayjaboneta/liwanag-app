# Liwanag — Light for Every Family's ASD Journey

A parent-driven resource website dedicated to bringing evidence-based autism information to Filipino families.

## 🌟 What is Liwanag?

Liwanag (Filipino for "light") is a free, non-commercial resource site for Filipino parents navigating Autism Spectrum Disorder. It provides research-backed information on biomedical interventions, practical tools, and a directory of specialists in the Philippines.

## 📁 Project Structure

```
liwanag/
├── src/
│   ├── app/
│   │   ├── layout.jsx          # Root layout (Nav + Footer)
│   │   ├── page.jsx            # Landing page
│   │   ├── globals.css         # Global styles & design system
│   │   ├── understanding-asd/  # About ASD page
│   │   ├── cfd-fraa/           # CFD & FRAA explainer
│   │   ├── doctors/            # Doctor directory
│   │   ├── supplements/        # Supplements & protocols
│   │   └── research/           # Research library
│   └── components/
│       ├── Nav.jsx             # Navigation (desktop + mobile)
│       ├── Footer.jsx          # Site footer
│       ├── PageHero.jsx        # Reusable inner page hero
│       └── ScrollAnimator.jsx  # Scroll-triggered animations
├── package.json
├── next.config.js
└── jsconfig.json
```

## 🚀 Deployment to Vercel

### Step 1: Push to GitHub

```bash
cd liwanag
git init
git add .
git commit -m "Initial commit: Liwanag ASD resource site"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/liwanag.git
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click "New Project"
3. Import the `liwanag` repository
4. Vercel will auto-detect Next.js — just click "Deploy"
5. Your site will be live at `liwanag.vercel.app` (or set a custom domain)

### Step 3: Custom domain (optional)

In your Vercel project settings, go to **Domains** and add your custom domain (e.g., `liwanag.ph`).

## 🛠 Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📄 Pages

| Page | Route | Status |
|------|-------|--------|
| Landing | `/` | ✅ Complete |
| Understanding ASD | `/understanding-asd` | ✅ Complete |
| CFD & FRAA | `/cfd-fraa` | ✅ Complete |
| Doctor Directory | `/doctors` | ✅ Structure ready |
| Supplements & Protocols | `/supplements` | ✅ Complete |
| Research Library | `/research` | ✅ Complete |
| ATEC Screener | External link | ✅ Live at atec-screener.vercel.app |

## ⚠️ Disclaimer

Liwanag is not a medical provider. All content is for informational purposes only and should not be considered medical advice. Always consult with a qualified healthcare professional before starting any treatment or intervention.
