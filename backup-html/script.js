// ===========================
// Content Data (English & Turkish)
// ===========================

const content = {
    en: {
        nav: {
            home: 'Home',
            about: 'About',
            experience: 'Experience',
            projects: 'Projects',
            skills: 'Skills',
            contact: 'Contact'
        },
        hero: {
            name: 'Murat Alkaptan',
            title: 'Full Stack Developer & Database Specialist',
            subtitle: 'Building innovative solutions at Takasbank | AI & Cybersecurity Enthusiast | Teknofest Robotics Competitor',
            viewProjects: 'View Projects',
            contactMe: 'Contact Me'
        },
        sections: {
            about: 'About Me',
            experience: 'Experience',
            projects: 'Featured Projects',
            skills: 'Skills & Technologies',
            education: 'Education & Certifications',
            contact: 'Get In Touch'
        }
    },
    tr: {
        nav: {
            home: 'Ana Sayfa',
            about: 'Hakkımda',
            experience: 'Deneyim',
            projects: 'Projeler',
            skills: 'Yetenekler',
            contact: 'İletişim'
        },
        hero: {
            name: 'Murat Alkaptan',
            title: 'Full Stack Developer & Veritabanı Uzmanı',
            subtitle: 'Takasbank\'ta yenilikçi çözümler geliştiriyorum | Yapay Zeka & Siber Güvenlik Meraklısı | Teknofest Robotik Yarışmacısı',
            viewProjects: 'Projeleri Gör',
            contactMe: 'İletişime Geç'
        },
        sections: {
            about: 'Hakkımda',
            experience: 'Deneyim',
            projects: 'Öne Çıkan Projeler',
            skills: 'Yetenekler & Teknolojiler',
            education: 'Eğitim & Sertifikalar',
            contact: 'İletişime Geçin'
        }
    }
};

// ===========================
// Language Toggle
// ===========================

let currentLang = 'en';

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'tr' : 'en';
    updateLanguage();
    
    // Update button text
    const langButtons = document.querySelectorAll('#lang-toggle, #lang-toggle-mobile');
    langButtons.forEach(btn => {
        const span = btn.querySelector('span') || btn;
        if (span.tagName === 'SPAN') {
            span.textContent = currentLang.toUpperCase();
        } else {
            btn.innerHTML = `Language: <span class="font-semibold">${currentLang.toUpperCase()}</span>`;
        }
    });
}

function updateLanguage() {
    const lang = content[currentLang];
    
    // Update navigation
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    navLinks.forEach((link, index) => {
        const href = link.getAttribute('href');
        if (href === '#home') link.textContent = lang.nav.home;
        else if (href === '#about') link.textContent = lang.nav.about;
        else if (href === '#experience') link.textContent = lang.nav.experience;
        else if (href === '#projects') link.textContent = lang.nav.projects;
        else if (href === '#skills') link.textContent = lang.nav.skills;
        else if (href === '#contact') link.textContent = lang.nav.contact;
    });
    
    // Update section titles
    document.querySelectorAll('.section-title').forEach(title => {
        const sectionId = title.closest('section').id;
        if (sectionId === 'about') title.textContent = lang.sections.about;
        else if (sectionId === 'experience') title.textContent = lang.sections.experience;
        else if (sectionId === 'projects') title.textContent = lang.sections.projects;
        else if (sectionId === 'skills') title.textContent = lang.sections.skills;
        else if (sectionId === 'education') title.textContent = lang.sections.education;
        else if (sectionId === 'contact') title.textContent = lang.sections.contact;
    });
}

// ===========================
// Mobile Menu Toggle
// ===========================

function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenu.classList.toggle('hidden');
}

// ===========================
// Smooth Scrolling & Active Nav
// ===========================

function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
}

// ===========================
// Navbar Scroll Effect
// ===========================

function handleNavbarScroll() {
    const navbar = document.getElementById('navbar');
    
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// ===========================
// Scroll Animations
// ===========================

function handleScrollAnimations() {
    const elements = document.querySelectorAll('.glass-card, .project-card, .contact-card');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        
        if (elementTop < window.innerHeight - 100 && elementBottom > 0) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// ===========================
// Initialize Scroll Animations
// ===========================

function initScrollAnimations() {
    const elements = document.querySelectorAll('.glass-card, .project-card, .contact-card');
    
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = `all 0.6s ease-out ${index * 0.1}s`;
    });
}

// ===========================
// Event Listeners
// ===========================

document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    
    // Close mobile menu when clicking a link
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href') && this.getAttribute('href').startsWith('#')) {
                mobileMenu.classList.add('hidden');
            }
        });
    });
    
    // Language toggle
    const langToggle = document.getElementById('lang-toggle');
    const langToggleMobile = document.getElementById('lang-toggle-mobile');
    
    langToggle.addEventListener('click', toggleLanguage);
    langToggleMobile.addEventListener('click', toggleLanguage);
    
    // Scroll events
    window.addEventListener('scroll', function() {
        handleNavbarScroll();
        updateActiveNav();
        handleScrollAnimations();
    });
    
    // Initialize
    initScrollAnimations();
    updateActiveNav();
    handleNavbarScroll();
    
    // Trigger scroll animations on load
    setTimeout(handleScrollAnimations, 100);
});

// ===========================
// Smooth Scroll for Navigation
// ===========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ===========================
// Add Particle Effect (Simple)
// ===========================

function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    // Create floating particles
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 4 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = `rgba(${99 + Math.random() * 40}, ${102 + Math.random() * 40}, 241, ${Math.random() * 0.3 + 0.1})`;
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `float ${10 + Math.random() * 10}s ease-in-out infinite`;
        particle.style.animationDelay = Math.random() * 5 + 's';
        
        particlesContainer.appendChild(particle);
    }
}

// Initialize particles
document.addEventListener('DOMContentLoaded', createParticles);

// ===========================
// Performance: Throttle Scroll
// ===========================

function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply throttling to scroll events
window.addEventListener('scroll', throttle(function() {
    handleNavbarScroll();
    updateActiveNav();
    handleScrollAnimations();
}, 100));

console.log('🚀 Portfolio website loaded successfully!');
