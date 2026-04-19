# NEXUS — Cinematic Auth Portal

A premium futuristic authentication portal built with Next.js 14 App Router.

## Design Features
- 🌌 Animated particle canvas background with networked nodes
- 💎 Glassmorphism card with live glow pulse
- 🖱️ 3D perspective tilt on mouse move
- ⚡ Smooth Login ↔ Register tab switch with card width morph
- 📐 Two-column compact register layout (no vertical overflow)
- 🌙 Dark / Light mode toggle
- 👁️ Password show/hide
- 🔔 Toast notifications on submit
- 📡 Scan line ambient effect
- 🔵 Neon cyan/purple/green accent system

## File Structure
```
nexus-auth/
├── app/
│   ├── layout.jsx          # Root layout + metadata
│   ├── globals.css         # All cinematic styles
│   └── (auth)/
│       └── login/
│           └── page.jsx    # Main auth page
├── components/
│   ├── AuthCard.jsx        # Card shell + 3D tilt + toast
│   ├── LoginForm.jsx       # Sign in form
│   ├── RegisterForm.jsx    # 2-column register form
│   └── Background3D.jsx    # Particle canvas + orbs
├── package.json
└── next.config.js
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000/login](http://localhost:3000/login)

## Customization

- Colors: Edit CSS variables in `globals.css` `:root`
- Particles: Adjust count/speed in `Background3D.jsx`
- Card sizing: `--card-width` and `--card-width-reg` in `:root`
- Fonts: Orbitron (headings) + Syne (body) via Google Fonts
