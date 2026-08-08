# ⚡ DarkStack — Premium Development Agency Website

Full professional dark-themed agency website built in **React** with **3D scroll effects**.

## 🛠️ Tech Stack (Advanced Libraries)
- **React 18** + **Vite** — blazing fast build
- **Three.js + @react-three/fiber + @react-three/drei** — 3D particle field, torus knot, icosahedron & glowing rings that react to page scroll
- **Framer Motion** — scroll-triggered animations, parallax, counters, hover 3D tilts
- Custom AI-generated images for every service

## 📄 Sections
1. Hero (parallax + floating chips + 3D background)
2. Services marquee strip
3. 6 Service cards — App Dev, Web Dev, Casino Games, Investment & MLM, Game Dev, Blockchain
4. Animated stats counters
5. Flagship showcase (Casino / MLM-Investment / Games) with feature lists
6. 4-step process
7. Testimonials
8. Tech stack pills
9. CTA + Contact form
10. Footer

## ▶️ Run Locally
```bash
npm install
npm run dev
```

## 🚀 Deploy to Vercel (2 minutes)

### Option 1 — Vercel CLI
```bash
npm i -g vercel
vercel          # follow prompts
vercel --prod   # production deploy
```

### Option 2 — GitHub + Vercel Dashboard
1. Push this folder to a GitHub repo:
   ```bash
   git init && git add . && git commit -m "DarkStack agency website"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import your repo
3. Vercel auto-detects **Vite** — just click **Deploy**
   - Build command: `npm run build`
   - Output directory: `dist`

`vercel.json` is already included (SPA rewrites configured). ✅

## 📁 Structure
```
darkstack/
├── public/images/        # AI-generated service images
├── src/
│   ├── components/
│   │   ├── Scene3D.jsx   # Three.js scroll-reactive 3D background
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Services.jsx
│   │   ├── Stats.jsx
│   │   ├── Showcase.jsx
│   │   ├── Process.jsx
│   │   ├── Testimonials.jsx
│   │   ├── Sections.jsx  # TechStack + CTA + Contact
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── vite.config.js
└── vercel.json
```
