# Shlok Jani — Portfolio Website

# 🌐 Live Website 
➤ https://shlokjaniportfolio.netlify.app


A premium, futuristic personal portfolio built with React + Vite + Tailwind CSS.

## Features
- 🎨 Dark theme with neon blue/purple gradient accents
- ✨ Interactive particle background with mouse interaction
- 🖱️ Custom cursor with glow & follower effect
- 📜 Scroll-based parallax & 3D animations
- 🃏 3D tilt project cards on hover
- ⌨️ Typing animation in hero section
- 📊 Animated skill bars and counters
- 📱 Fully responsive (mobile + desktop)
- 🌐 Glassmorphism UI components

## Quick Start

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
npm run preview
```

## Deploy to Netlify / GitHub Pages

### Netlify
```bash
npm run build
# Drag the dist/ folder to Netlify Drop
```

### GitHub Pages (using gh-pages)
```bash
npm install -D gh-pages
# Add to package.json scripts: "deploy": "gh-pages -d dist"
npm run build && npm run deploy
```

## Customization

1. **Personal info**: Update `src/components/Hero.jsx`, `About.jsx`
2. **Projects**: Edit the `projects` array in `src/components/Projects.jsx`
3. **Skills**: Edit `skillCategories` in `src/components/Skills.jsx`
4. **Timeline**: Edit `timeline` in `src/components/Experience.jsx`
5. **Contact**: Update email/links in `src/components/Contact.jsx`
6. **Colors**: Modify CSS variables in `src/index.css`

## File Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Sticky nav with active section tracking
│   ├── Hero.jsx            # Hero with typing effect & parallax
│   ├── About.jsx           # About with animated code block & counters
│   ├── Skills.jsx          # Interactive skill cards with 3D tilt
│   ├── Projects.jsx        # 3D tilt project showcase cards
│   ├── Experience.jsx      # Animated timeline
│   ├── Contact.jsx         # Contact form + social links
│   ├── Footer.jsx          # Footer
│   ├── CustomCursor.jsx    # Custom cursor effect
│   └── ParticleBackground.jsx  # Canvas particle system
├── App.jsx                 # Root component with scroll/intersection logic
├── main.jsx                # Entry point
└── index.css               # Global styles & CSS variables
```
