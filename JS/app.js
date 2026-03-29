const body = document.body;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const themeToggle = document.getElementById('themeToggle');

window.addEventListener('load', () => {
    if (prefersReducedMotion) {
        body.style.opacity = '1';
        return;
    }

    body.style.opacity = '0';
    setTimeout(() => {
        body.style.transition = 'opacity 0.5s ease';
        body.style.opacity = '1';
    }, 80);
});

const currentTheme = localStorage.getItem('theme') || 'dark';
body.setAttribute('data-theme', currentTheme);
updateThemeIcon(currentTheme);

function updateThemeIcon(theme) {
    if (!themeToggle) return;
    themeToggle.innerHTML = theme === 'dark'
        ? '<i class="fas fa-moon"></i>'
        : '<i class="fas fa-sun"></i>';
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const theme = body.getAttribute('data-theme');
        const nextTheme = theme === 'dark' ? 'light' : 'dark';
        body.setAttribute('data-theme', nextTheme);
        localStorage.setItem('theme', nextTheme);
        updateThemeIcon(nextTheme);
    });
}

if (typeof AOS !== 'undefined') {
    AOS.init({
        duration: prefersReducedMotion ? 0 : 800,
        easing: 'ease-in-out-cubic',
        once: true,
        offset: 100,
        disable: prefersReducedMotion
    });
}

const heroTag = document.querySelector('.hero-tag');
if (heroTag) {
    heroTag.textContent = 'Available for frontend roles and freelance projects';
}

const heroBadges = Array.from(document.querySelectorAll('.hero-badge'));
const badgeContent = [
    ['fab fa-react', 'React UI'],
    ['fas fa-mobile-screen-button', 'Responsive First'],
    ['fas fa-plug', 'API Integration'],
    ['fas fa-briefcase', 'Open to Work']
];

heroBadges.forEach((badge, index) => {
    const [icon, label] = badgeContent[index] || [];
    if (!icon) return;
    badge.innerHTML = `<i class="badge-icon ${icon}"></i><span>${label}</span>`;
});

const footerCopy = document.querySelector('footer p');
if (footerCopy) {
    footerCopy.innerHTML = '&copy; 2026 <span>Ebrahim Abdelmonem</span>. Frontend Developer and React Specialist.';
}

const navbar = document.querySelector('.navbar');
const backTop = document.getElementById('backTop');
window.addEventListener('scroll', () => {
    if (navbar) {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
    }

    if (backTop) {
        backTop.classList.toggle('show', window.scrollY > 300);
    }
}, { passive: true });

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 120) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
}, { passive: true });

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', event => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (!target) return;

        event.preventDefault();
        target.scrollIntoView({
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
            block: 'start'
        });
    });
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        const collapse = document.querySelector('.navbar-collapse');
        if (collapse?.classList.contains('show')) {
            collapse.classList.remove('show');
        }
    });
});

const fadeTargets = document.querySelectorAll('.fade-in');
if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

    fadeTargets.forEach(element => observer.observe(element));
} else {
    fadeTargets.forEach(element => element.classList.add('active'));
}

document.querySelectorAll('.skill-badge').forEach(badge => {
    badge.addEventListener('mouseenter', () => {
        badge.style.transform = 'scale(1.08) translateY(-1px)';
    });

    badge.addEventListener('mouseleave', () => {
        badge.style.transform = '';
    });
});

document.querySelectorAll('.filter-btn').forEach(button => {
    button.addEventListener('click', function () {
        document.querySelectorAll('.filter-btn').forEach(item => item.classList.remove('active'));
        this.classList.add('active');

        const filter = this.dataset.filter;
        document.querySelectorAll('.project-item').forEach(project => {
            const matches = filter === 'all' || project.dataset.cat === filter;
            project.style.transition = 'opacity 0.35s ease, transform 0.35s ease';

            if (matches) {
                project.style.display = '';
                setTimeout(() => {
                    project.style.opacity = '1';
                    project.style.transform = 'translateY(0)';
                }, 10);
                return;
            }

            project.style.opacity = '0';
            project.style.transform = 'translateY(20px)';
            setTimeout(() => {
                project.style.display = 'none';
            }, 350);
        });
    });
});

const form = document.getElementById('contactForm');
const message = document.getElementById('formMessage');
if (form && message) {
    form.addEventListener('submit', event => {
        event.preventDefault();

        const submitButton = form.querySelector('button[type="submit"]');
        if (!submitButton) return;

        const originalContent = submitButton.innerHTML;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitButton.disabled = true;

        setTimeout(() => {
            message.style.display = 'block';
            message.className = 'mt-4 success';
            message.innerHTML = '<i class="fas fa-check-circle me-2"></i>Message sent! I will get back to you soon.';
            form.reset();
            submitButton.innerHTML = originalContent;
            submitButton.disabled = false;

            setTimeout(() => {
                message.style.display = 'none';
            }, 5000);
        }, 1500);
    });
}

document.querySelectorAll('.form-control').forEach(input => {
    input.addEventListener('focus', function () {
        const label = this.closest('.form-group')?.querySelector('label');
        if (label) label.style.color = 'var(--primary-light)';
    });

    input.addEventListener('blur', function () {
        const label = this.closest('.form-group')?.querySelector('label');
        if (label) label.style.color = '';
    });
});

const commandPalette = document.getElementById('commandPalette');
const commandToggle = document.getElementById('commandToggle');
const commandBackdrop = document.getElementById('commandBackdrop');
const commandClose = document.getElementById('commandClose');
const commandInput = document.getElementById('commandInput');
const commandEmpty = document.getElementById('commandEmpty');
const commandItems = Array.from(document.querySelectorAll('.command-item'));

function updateCommandResults() {
    if (!commandInput || !commandEmpty) return;

    const query = commandInput.value.trim().toLowerCase();
    let firstVisible = null;
    let visibleCount = 0;

    commandItems.forEach(item => {
        const text = item.textContent.toLowerCase();
        const keywords = (item.dataset.keywords || '').toLowerCase();
        const matches = !query || text.includes(query) || keywords.includes(query);

        item.hidden = !matches;
        item.classList.remove('is-active');

        if (matches) {
            visibleCount += 1;
            firstVisible = firstVisible || item;
        }
    });

    if (firstVisible) {
        firstVisible.classList.add('is-active');
    }

    commandEmpty.hidden = visibleCount !== 0;
}

function closeCommandPalette() {
    if (!commandPalette || !commandInput) return;
    commandPalette.classList.remove('open');
    commandPalette.setAttribute('aria-hidden', 'true');
    commandInput.value = '';
    updateCommandResults();
}

function openCommandPalette() {
    if (!commandPalette || !commandInput) return;
    commandPalette.classList.add('open');
    commandPalette.setAttribute('aria-hidden', 'false');
    updateCommandResults();
    commandInput.focus();
}

function activateCommandItem(item) {
    if (!item) return;

    const target = item.dataset.target;
    const href = item.getAttribute('href');
    closeCommandPalette();

    if (target) {
        const section = document.querySelector(target);
        if (section) {
            section.scrollIntoView({
                behavior: prefersReducedMotion ? 'auto' : 'smooth',
                block: 'start'
            });
        }
        return;
    }

    if (!href) return;

    if (item.getAttribute('target') === '_blank') {
        window.open(href, '_blank', 'noopener,noreferrer');
        return;
    }

    window.location.href = href;
}

if (commandToggle) {
    commandToggle.addEventListener('click', openCommandPalette);
}

if (commandBackdrop) {
    commandBackdrop.addEventListener('click', closeCommandPalette);
}

if (commandClose) {
    commandClose.addEventListener('click', closeCommandPalette);
}

if (commandInput) {
    commandInput.addEventListener('input', updateCommandResults);
    commandInput.addEventListener('keydown', event => {
        if (event.key !== 'Enter') return;
        const firstVisible = commandItems.find(item => !item.hidden);
        if (!firstVisible) return;
        event.preventDefault();
        activateCommandItem(firstVisible);
    });
}

commandItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        commandItems.forEach(entry => entry.classList.remove('is-active'));
        item.classList.add('is-active');
    });

    item.addEventListener('click', event => {
        event.preventDefault();
        activateCommandItem(item);
    });
});

document.addEventListener('keydown', event => {
    const isShortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k';
    if (isShortcut) {
        event.preventDefault();
        if (commandPalette?.classList.contains('open')) {
            closeCommandPalette();
        } else {
            openCommandPalette();
        }
        return;
    }

    if (!commandPalette?.classList.contains('open')) return;

    if (event.key === 'Escape') {
        event.preventDefault();
        closeCommandPalette();
    }
});
