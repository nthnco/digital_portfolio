# Nathan So - Digital Portfolio

A single-page React portfolio website with a dark terminal/code-core aesthetic.

## Tech Stack

- **React** with Vite
- **CSS Modules** for styling
- **Google Fonts**: JetBrains Mono + Space Grotesk
- Pure CSS animations (no third-party libraries)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

The production build will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Nav.jsx                 # Top navigation with mobile hamburger
│   ├── Hero.jsx                # Hero section with animated intro
│   ├── TerminalWidget.jsx      # Floating Python terminal widget
│   ├── Projects.jsx            # Project showcase grid
│   ├── Interests.jsx           # Beyond the Code section
│   ├── Contact.jsx             # Contact links and email
│   ├── Resume.jsx              # Resume section with download
│   └── SectionHeader.jsx       # Reusable section header component
├── styles/
│   ├── global.css              # Design system variables, grid bg, scanlines
│   └── [Component].module.css  # Component-specific styles
├── App.jsx
└── main.jsx
```

## Customization

### Adding Your Resume PDF

1. Place your resume PDF in the `public/` folder
2. Name it `resume.pdf`
3. The download buttons will automatically link to it

### Updating Content

Edit the component files directly:
- **Hero.jsx** - Name, bio, stats
- **Projects.jsx** - Project cards
- **Interests.jsx** - Personal interests
- **Contact.jsx** - Social links and email
- **Resume.jsx** - Education, experience, technologies

### Design System

All colors and fonts are defined in `src/styles/global.css`:

```css
--bg-primary: #0a0a0f
--accent-green: #00ff8c
--text-primary: #f0f0f6
--text-muted: rgba(226, 226, 232, 0.55)
--font-body: 'Space Grotesk'
--font-mono: 'JetBrains Mono'
```

## Features

- ✅ Responsive design (mobile-friendly)
- ✅ Smooth scroll navigation
- ✅ Animated page load (staggered fade-in)
- ✅ Terminal widget with syntax highlighting
- ✅ Project cards with hover effects
- ✅ Grid background with scanline overlay
- ✅ Mobile hamburger menu
- ✅ Copy-to-clipboard email button

## Deployment

This site can be deployed to:
- **Vercel** (recommended for React/Vite)
- **Netlify**
- **GitHub Pages**
- Any static hosting service

For Vercel:
```bash
npm install -g vercel
vercel
```

## License

MIT
