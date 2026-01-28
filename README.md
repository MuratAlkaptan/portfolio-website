# Murat Alkaptan - Portfolio Website (React)

Modern, premium portfolio website built with React, featuring Apple-style scroll-snapping sections and bilingual support (English/Turkish).

## 🚀 Features

### Design & User Experience
- ✅ **Apple-Style Scroll Snapping** - Each section fills the viewport and snaps into place when scrolling
- ✅ **Smooth Animations** - Framer Motion animations throughout
- ✅ **Glassmorphism UI** - Modern semi-transparent card effects
- ✅ **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- ✅ **Bilingual Support** - Toggle between English and Turkish

### Technical Features
- ⚛️ **React 18** - Modern component-based architecture
- ⚡ **Vite** - Lightning-fast development and optimized builds
- 🎨 **Tailwind CSS** - Utility-first styling
- 🎭 **Framer Motion** - Smooth, performant animations
- 🎯 **Lucide React** - Beautiful, consistent icons

## 📁 Project Structure

```
CVWeb/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx          # Navigation with language toggle
│   │   │   └── Footer.jsx          # Footer component
│   │   └── sections/
│   │       ├── HeroSection.jsx     # Hero with name and CTA
│   │       ├── AboutSection.jsx    # About me with feature cards
│   │       ├── ExperienceSection.jsx  # Work experience timeline
│   │       ├── ProjectsSection.jsx # Project showcase cards
│   │       ├── SkillsSection.jsx   # Skills categorized by type
│   │       ├── EducationSection.jsx  # Education & certifications
│   │       └── ContactSection.jsx  # Contact information
│   ├── data/
│   │   └── content.js              # Bilingual content (EN/TR)
│   ├── App.jsx                     # Main app component
│   ├── index.css                   # Global styles + Tailwind
│   └── main.jsx                    # React entry point
├── backup-html/                    # Original HTML version backup
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🛠️ Development

### Prerequisites
- Node.js (v20 or higher)
- npm (v10 or higher)

### Installation

```bash
# Navigate to project directory
cd /Users/muratalkaptan/CVWeb

# Install dependencies (already done if you followed setup)
npm install

# Start development server
npm run dev
```

The site will be available at **http://localhost:5173/**

### Build for Production

```bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview
```

## 🎨 Customization

### Update Content

Edit `src/data/content.js` to update:
- Personal information
- Work experience
- Projects
- Skills
- Education

The file contains both English (`en`) and Turkish (`tr`) versions.

### Change Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  primary: {
    DEFAULT: '#6366f1',  // Change primary color
    dark: '#4f46e5',
  },
  secondary: '#8b5cf6',  // Change secondary color
  accent: '#14b8a6',      // Change accent color
},
```

### Modify Scroll Behavior

Edit scroll-snap settings in `src/index.css`:

```css
.scroll-container {
  scroll-snap-type: y mandatory;  /* Change snap behavior */
  scroll-behavior: smooth;
}
```

## 🚀 Deployment

### Vercel (Recommended)

1. **Create GitHub Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: React portfolio with scroll snapping"
   git branch -M main
   git remote add origin https://github.com/MuratAlkaptan/portfolio-website.git
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Import `portfolio-website` repository
   - Vercel auto-detects Vite settings
   - Click "Deploy"
   - Site live in ~30 seconds!

Vercel automatically runs:
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Framework: Vite (auto-detected)

### Alternative Deployment Options

**Netlify:**
```bash
# Same GitHub setup as above
# Then connect at netlify.com
# Auto-detects Vite configuration
```

**GitHub Pages:**
```bash
# Requires additional configuration in vite.config.js
# Add: base: '/repository-name/'
# Use gh-pages package for deployment
```

**Cloudflare Pages:**
- Connect GitHub repository at pages.cloudflare.com
- Auto-detects Vite
- Deploy

## 📝 Key Differences from HTML Version

### Advantages of React Version:
- ✅ **Apple-style scroll snapping** - Immersive section-by-section experience
- ✅ **Better performance** - Virtual DOM and optimized rendering
- ✅ **Component reusability** - Easier to maintain and update
- ✅ **Advanced animations** - Framer Motion smooth transitions
- ✅ **State management** - Cleaner language switching
- ✅ **Modern tooling** - Hot reload, better debugging

### Build Process:
- **Development**: `npm run dev` (cannot just open HTML file)
- **Production**: `npm run build` creates optimized `dist/` folder
- **Deployment**: Same simple process (Vercel/Netlify still work great!)

## 🎯 Section Features

### Scroll Snapping
Each section (`scroll-section` class) fills the viewport and snaps into place when scrolling - just like Apple's product pages!

- **Desktop**: Full scroll-snap experience
- **Mobile**: Scroll-snap disabled for better touch navigation

### Navigation
- Sticky navbar with blur effect
- Smooth scroll to sections
- Active section highlighting
- Language toggle (EN/TR)
- Responsive mobile menu

### Animations
- Fade-in on scroll (Framer Motion)
- Staggered card animations
- Hover effects and transitions
- Scale and transform effects

## 📱 Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📧 Contact

- **Email**: muratalkaptan1@gmail.com
- **GitHub**: [@MuratAlkaptan](https://github.com/MuratAlkaptan)
- **Phone**: +90 555 889 6755
- **Location**: Istanbul, Turkey

## 📄 License

This project is open source and available for personal use.

---

**Built with ❤️ using React, Tailwind CSS, Framer Motion & Vite**
