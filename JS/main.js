window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 80);
});

// ---- Dark/Light Mode Toggle ----
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;
const body = document.body;

// Check for saved theme preference or default to 'dark'
const currentTheme = localStorage.getItem('theme') || 'dark';
body.setAttribute('data-theme', currentTheme);
updateThemeIcon(currentTheme);

function updateThemeIcon(theme) {
    if (themeToggle) {
        themeToggle.innerHTML = theme === 'dark' ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
    }
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const theme = body.getAttribute('data-theme');
        const newTheme = theme === 'dark' ? 'light' : 'dark';
        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
}

// ---- Initialize AOS (Animate On Scroll) ----
if (typeof AOS !== 'undefined') {
    AOS.init({
        duration: 800,
        easing: 'ease-in-out-cubic',
        once: true,
        offset: 100,
        disable: false
    });
}

// ---- Navbar scroll ----
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    document.getElementById('backTop').classList.toggle('show', window.scrollY > 300);
}, { passive: true });

// ---- Scroll spy ----
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 120) current = s.getAttribute('id');
    });
    navLinks.forEach(l => {
        l.classList.remove('active');
        if (l.getAttribute('href') === '#' + current) l.classList.add('active');
    });
}, { passive: true });

// ---- Smooth scroll ----
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        e.preventDefault();
        const t = document.querySelector(a.getAttribute('href'));
        if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// ---- Mobile nav auto-close ----
document.querySelectorAll('.nav-link').forEach(l => {
    l.addEventListener('click', () => {
        const nc = document.querySelector('.navbar-collapse');
        if (nc.classList.contains('show')) nc.classList.remove('show');
    });
});

// ---- Fade-in observer ----
const io = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
        if (e.isIntersecting) {
            setTimeout(() => e.target.classList.add('active'), 80);
            io.unobserve(e.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
document.querySelectorAll('.fade-in').forEach(el => io.observe(el));

// ---- Typing effect ----
const texts = ['Front-End Developer', 'React.js Specialist', 'Clean UI · Modern UX', 'Problem Solver'];
let ti = 0, ci = 0, deleting = false;
const el = document.getElementById('typed-text');
function type() {
    const cur = texts[ti];
    const display = deleting ? cur.substring(0, ci--) : cur.substring(0, ci++);
    el.innerHTML = display + '<span class="cursor"></span>';
    let speed = deleting ? 45 : 95;
    if (!deleting && ci > cur.length) { speed = 2000; deleting = true; }
    else if (deleting && ci < 0) { deleting = false; ti = (ti + 1) % texts.length; speed = 400; }
    setTimeout(type, speed);
}
setTimeout(type, 1200);

// ---- Skill badge hover ----
document.querySelectorAll('.skill-badge').forEach(b => {
    b.addEventListener('mouseenter', () => b.style.transform = 'scale(1.08) translateY(-1px)');
    b.addEventListener('mouseleave', () => b.style.transform = '');
});

// ---- Project filter ----
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function () {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        const f = this.dataset.filter;
        document.querySelectorAll('.project-item').forEach(item => {
            const match = f === 'all' || item.dataset.cat === f;
            item.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
            if (match) { item.style.display = ''; setTimeout(() => { item.style.opacity = '1'; item.style.transform = 'translateY(0)'; }, 10); }
            else { item.style.opacity = '0'; item.style.transform = 'translateY(20px)'; setTimeout(() => item.style.display = 'none', 350); }
        });
    });
});

// ---- Form ----
const form = document.getElementById('contactForm');
const msg  = document.getElementById('formMessage');
form.addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = form.querySelector('button[type=submit]');
    const orig = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';
    btn.disabled = true;
    setTimeout(() => {
        msg.style.display = 'block';
        msg.className = 'mt-4 success';
        msg.innerHTML = '<i class="fas fa-check-circle me-2"></i>Message sent! I\'ll get back to you soon.';
        form.reset(); btn.innerHTML = orig; btn.disabled = false;
        setTimeout(() => msg.style.display = 'none', 5000);
    }, 2000);
});

// ---- Form label animation ----
document.querySelectorAll('.form-control').forEach(input => {
    input.addEventListener('focus', function() {
        const label = this.closest('.form-group')?.querySelector('label');
        if (label) label.style.color = 'var(--primary-light)';
    });
    input.addEventListener('blur', function() {
        const label = this.closest('.form-group')?.querySelector('label');
        if (label) label.style.color = '';
    });
});