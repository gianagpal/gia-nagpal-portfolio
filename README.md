# Gia Nagpal — Personal Portfolio

A premium dark-themed personal portfolio built with React + Tailwind CSS.

## Quick Start (Local Development)

### Prerequisites
- Node.js 18+ installed
- yarn or npm

### Run Frontend

```bash
cd frontend
yarn install      # or: npm install
yarn start        # or: npm start
```

Open http://localhost:3000 in your browser.

## Folder Structure

```
frontend/
├── src/
│   ├── App.js                  ← Main app entry
│   ├── components/
│   │   ├── Navbar.jsx          ← Floating navbar
│   │   ├── Hero.jsx            ← Hero section (edit your name/bio here)
│   │   ├── About.jsx           ← About section (edit your story here)
│   │   ├── Skills.jsx          ← Skills section (edit your skills here)
│   │   ├── Projects.jsx        ← Projects section (add your projects here)
│   │   ├── Contact.jsx         ← Contact form
│   │   └── Footer.jsx          ← Footer
│   ├── hooks/
│   │   └── useInView.js        ← Scroll animation helper
│   ├── index.css               ← Global styles + animations
│   └── App.css                 ← App root styles
├── tailwind.config.js          ← Colors + fonts config
└── package.json
```

## Tech Stack
- React 19
- Tailwind CSS 3
- Lucide React (icons)
- Framer Motion (installed, CSS animations used)
- Google Fonts: Outfit + DM Sans + JetBrains Mono
