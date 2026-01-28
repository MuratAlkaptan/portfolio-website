# Murat Alkaptan - Portfolio Website

A modern, responsive portfolio website showcasing my experience as a Full Stack Developer & Database Specialist.

## 🚀 Features

- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Bilingual Support** - Switch between English and Turkish
- **Modern UI** - Glassmorphism effects, smooth animations, and gradient accents
- **Interactive Navigation** - Smooth scrolling and active section highlighting
- **Comprehensive Sections**:
  - Hero section with introduction
  - About me
  - Work experience timeline
  - Featured projects
  - Skills & technologies
  - Education & certifications
  - Contact information

## 🛠️ Technologies Used

- **HTML5** - Semantic structure
- **CSS3** - Custom styles with Tailwind CSS (CDN)
- **JavaScript** - Interactive features and animations
- **Google Fonts** - Inter & Space Grotesk typography

## 📁 Project Structure

```
CVWeb/
├── index.html          # Main HTML file
├── styles.css          # Custom CSS styles
├── script.js           # JavaScript functionality
└── README.md          # This file
```

## 🌐 Local Development

To run this website locally:

1. **Clone or download** this repository
2. **Open `index.html`** in your web browser
   - You can simply double-click the file
   - Or right-click and select "Open with" → your browser
   - Or use a local server (recommended for development)

### Using a Local Server (Optional but Recommended)

If you have Python installed:

```bash
# Python 3
python3 -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Then visit `http://localhost:8000` in your browser.

If you have Node.js and npm installed:

```bash
# Install a simple HTTP server globally
npm install -g http-server

# Run the server
http-server
```

## 🚢 Deployment Options

This is a static website that can be deployed to various free hosting services:

### Option 1: Vercel (Recommended)
1. Create a GitHub repository and push your code
2. Go to [vercel.com](https://vercel.com) and sign up with GitHub
3. Import your repository
4. Deploy (automatic, takes ~30 seconds)

### Option 2: Netlify
1. Create a GitHub repository and push your code
2. Go to [netlify.com](https://netlify.com) and sign up
3. Connect your GitHub repository
4. Deploy

### Option 3: GitHub Pages
1. Create a GitHub repository named `yourusername.github.io`
2. Push your code to the `main` branch
3. Enable GitHub Pages in repository settings
4. Your site will be live at `https://yourusername.github.io`

### Option 4: Cloudflare Pages
1. Create a GitHub repository and push your code
2. Go to [pages.cloudflare.com](https://pages.cloudflare.com)
3. Connect your repository
4. Deploy

## 📝 Customization

### Updating Content

1. **Personal Information**: Edit the content directly in `index.html`
2. **Colors**: Modify the Tailwind config in `index.html` or CSS variables in `styles.css`
3. **Languages**: Edit the `content` object in `script.js` to update translations

### Adding Projects

Add a new project card in the Projects section of `index.html`:

```html
<div class="project-card group">
    <div class="h-48 bg-gradient-to-br from-primary to-purple-600 rounded-t-xl flex items-center justify-center text-6xl">
        <!-- Your emoji or icon -->
    </div>
    <div class="p-6">
        <h3 class="text-2xl font-display font-bold text-white mb-2">Project Name</h3>
        <p class="text-sm text-accent font-semibold mb-3">Description | Date</p>
        <p class="text-slate-300 mb-4 leading-relaxed">
            Project details...
        </p>
        <div class="flex flex-wrap gap-2 mb-4">
            <span class="tech-badge-sm">Tech 1</span>
            <span class="tech-badge-sm">Tech 2</span>
        </div>
    </div>
</div>
```

## 📱 Browser Compatibility

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers

## 📄 License

This project is open source and available for personal use.

## 📧 Contact

- **Email**: muratalkaptan1@gmail.com
- **GitHub**: [@MuratAlkaptan](https://github.com/MuratAlkaptan)
- **Phone**: +90 555 889 6755

---

Built with ❤️ by Murat Alkaptan
