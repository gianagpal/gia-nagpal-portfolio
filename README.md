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

## How to Customize

### 1. Add Your Photo
In `src/components/Hero.jsx`, replace the SVG avatar with:
```jsx
<img src="/your-photo.jpg" alt="Gia Nagpal" className="w-full h-full object-cover" />
```
Put your photo in the `public/` folder.

### 2. Edit Your Content
- **Name & Bio**: `Hero.jsx` — change the text in the component
- **About story**: `About.jsx` — update the paragraphs
- **Skills**: `Skills.jsx` — edit the `SKILL_CATEGORIES` array
- **Projects**: `Projects.jsx` — edit the `PROJECTS` array
- **Contact info**: `Contact.jsx` — update email, phone, location
- **Social links**: Search for `href: '#'` in each file and replace with your real URLs

### 3. Change Colors
In `tailwind.config.js` → `colors` → `blue-brand: '#2738F5'`

## Tech Stack
- React 19
- Tailwind CSS 3
- Lucide React (icons)
- Framer Motion (installed, CSS animations used)
- Google Fonts: Outfit + DM Sans + JetBrains Mono
