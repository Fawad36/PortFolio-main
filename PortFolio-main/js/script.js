/* ==========================================
   FAWAD ALI — PORTFOLIO v4.0
   Next Level JS
   ========================================== */

'use strict';

/* ==========================================
   PARTICLE CANVAS
   ========================================== */
(function initParticles() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let particles = [];
    let W, H;

    function resize() {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    function isDark() {
        return document.body.classList.contains('dark-mode');
    }

    class Particle {
        constructor() { this.reset(); }
        reset() {
            this.x = Math.random() * W;
            this.y = Math.random() * H;
            this.r = Math.random() * 1.5 + 0.5;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.alpha = Math.random() * 0.4 + 0.1;
        }
        update() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
        }
        draw() {
            const color = isDark() ? `rgba(99,102,241,${this.alpha})` : `rgba(99,102,241,${this.alpha * 0.7})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
            ctx.fillStyle = color;
            ctx.fill();
        }
    }

    // Create particles
    const COUNT = Math.min(60, Math.floor(W * H / 18000));
    for (let i = 0; i < COUNT; i++) particles.push(new Particle());

    // Draw connecting lines
    function drawLines() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    const alpha = (1 - dist / 120) * 0.15;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = isDark()
                        ? `rgba(99,102,241,${alpha})`
                        : `rgba(99,102,241,${alpha * 0.5})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, W, H);
        particles.forEach(p => { p.update(); p.draw(); });
        drawLines();
        requestAnimationFrame(animate);
    }
    animate();
})();

/* ==========================================
   CUSTOM CURSOR
   ========================================== */
(function initCursor() {
    const dot = document.querySelector('.cursor-dot');
    const outline = document.querySelector('.cursor-outline');
    if (!dot || !outline) return;

    let dotX = 0, dotY = 0;
    let outX = 0, outY = 0;

    document.addEventListener('mousemove', (e) => {
        dotX = e.clientX;
        dotY = e.clientY;
    });

    function animateCursor() {
        outX += (dotX - outX) * 0.12;
        outY += (dotY - outY) * 0.12;

        dot.style.left = dotX + 'px';
        dot.style.top = dotY + 'px';
        outline.style.left = outX + 'px';
        outline.style.top = outY + 'px';

        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover effect on interactive elements
    const hoverTargets = document.querySelectorAll('a, button, .btn, .skill-card, .portfolio-box, .services-box, .role-tag, .theme-toggle');
    hoverTargets.forEach(el => {
        el.addEventListener('mouseenter', () => outline.classList.add('hovered'));
        el.addEventListener('mouseleave', () => outline.classList.remove('hovered'));
    });
})();

/* ==========================================
   HEADER: STICKY + MOBILE MENU
   ========================================== */
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');
const header = document.querySelector('.header');
const navBackdrop = document.querySelector('#navBackdrop');

function openMobileMenu() {
    menuIcon.classList.add('bx-x');
    navbar.classList.add('active');
    if (navBackdrop) navBackdrop.classList.add('active');
    document.body.classList.add('menu-open');
}

function closeMobileMenu() {
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
    if (navBackdrop) navBackdrop.classList.remove('active');
    document.body.classList.remove('menu-open');
}

menuIcon.onclick = () => {
    navbar.classList.contains('active') ? closeMobileMenu() : openMobileMenu();
};

if (navBackdrop) {
    navBackdrop.addEventListener('click', closeMobileMenu);
}

const navLinks = document.querySelectorAll('header nav a');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        closeMobileMenu();
    });
});

// Close mobile menu on resize back to desktop
window.addEventListener('resize', () => {
    if (window.innerWidth > 991) closeMobileMenu();
});

/* ==========================================
   SCROLL: ACTIVE SECTION + STICKY HEADER
   ========================================== */
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Sticky header
    header.classList.toggle('sticky', scrollY > 80);

    // Active nav link
    sections.forEach(sec => {
        const offset = sec.offsetTop - 180;
        const height = sec.offsetHeight;
        const id = sec.getAttribute('id');

        if (scrollY >= offset && scrollY < offset + height) {
            navLinks.forEach(link => link.classList.remove('active'));
            const activeLink = document.querySelector(`header nav a[href="#${id}"]`);
            if (activeLink) activeLink.classList.add('active');
        }
    });
});

/* ==========================================
   DARK MODE
   ========================================== */
const darkModeIcon = document.querySelector('#darkMode-icon');

function setTheme(dark) {
    document.body.classList.toggle('dark-mode', dark);
    const icon = darkModeIcon.querySelector('i');
    icon.className = dark ? 'bx bx-sun' : 'bx bx-moon';
    localStorage.setItem('darkMode', dark);
}

darkModeIcon.onclick = () => {
    const isDark = !document.body.classList.contains('dark-mode');
    setTheme(isDark);
};

// Load saved theme
if (localStorage.getItem('darkMode') === 'true') {
    setTheme(true);
}

/* ==========================================
   TYPING EFFECT
   ========================================== */
(function typeWriter() {
    const el = document.getElementById('typed-name');
    if (!el) return;
    const text = 'Fawad Ali';
    let i = 0;

    function type() {
        if (i < text.length) {
            el.innerHTML = text.substring(0, i + 1) + '<span class="cursor" style="animation:blink 1s infinite;color:var(--main-color)">|</span>';
            i++;
            setTimeout(type, 120);
        } else {
            el.innerHTML = text;
        }
    }

    setTimeout(type, 800);
})();

/* ==========================================
   ROLE TAG ROTATION
   ========================================== */
(function initRoleTags() {
    const tags = document.querySelectorAll('.role-tag');
    if (!tags.length) return;
    let current = 0;

    function rotateTags() {
        tags[current].classList.remove('active');
        current = (current + 1) % tags.length;
        tags[current].classList.add('active');
    }

    setInterval(rotateTags, 2500);

    tags.forEach((tag, idx) => {
        tag.addEventListener('click', () => {
            tags[current].classList.remove('active');
            current = idx;
            tag.classList.add('active');
        });
    });
})();

/* ==========================================
   SKILLS: ANIMATED PROGRESS BARS
   ========================================== */
function animateProgressBars() {
    document.querySelectorAll('.progress-bar-fill').forEach(fill => {
        const width = fill.getAttribute('data-width');
        fill.style.width = '0%';
        setTimeout(() => { fill.style.width = width + '%'; }, 300);
    });
}

const skillsSection = document.querySelector('#skills');
if (skillsSection) {
    new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateProgressBars();
            }
        });
    }, { threshold: 0.2 }).observe(skillsSection);
}

/* ==========================================
   PORTFOLIO MODALS
   ========================================== */
const modal = document.getElementById('projectModal');
const modalBody = document.getElementById('modalBody');
const closeBtn = document.querySelector('.close');

const projects = {
    project1: {
        title: '🎨 Thumbnail Editor Pro',
        description: '🎨 Thumbnail Editor Pro For youtube you can edit or download youtube thumnail .   html , css ,js',
        tech: ['React', 'Node.js', 'MongoDB', 'Stripe', 'JWT'],
        link: 'https://fawad36.github.io/ProThumnailEdits/',
        image: 'images/portfolio1.jpg'
    },
    project2: {
        title: 'Imaginify — AI Image SaaS',
        description: 'AI-powered image processing SaaS built with Next.js, MongoDB, Clerk authentication, and Cloudinary. Integrates Hugging Face APIs for intelligent image restoration, generative fill, and background removal.',
        tech: ['Next.js', 'MongoDB', 'Clerk', 'Cloudinary', 'Hugging Face'],
        link: 'https://github.com/Fawad36/ImaginifyProject',
        image: 'images/portfolio2.jpg'
    },
    // project3: {
    //     title: 'Security Dashboard',
    //     description: 'Real-time cybersecurity monitoring dashboard built with Django and Python. Integrates Wireshark data streams, automated threat detection, and a clean analytics interface.',
    //     tech: ['Django', 'Python', 'Wireshark', 'Celery'],
    //     link: 'https://github.com/Fawad36',
    //     image: 'images/portfolio3.jpg'
    // },
    // project4: {
    //     title: 'Autonomous Content-to-Action Agent',
    //     description: 'A multi-file agentic application with a FastAPI backend (SQLAlchemy, CRUD endpoints), Streamlit frontend, and Groq API powered by LLaMA 3.3 70B. Features Plotly visualizations including pie charts, radar charts, and priority matrices.',
    //     tech: ['FastAPI', 'Streamlit', 'Groq API', 'LLaMA 3.3', 'SQLite', 'Plotly'],
    //     link: 'https://github.com/Fawad36',
    //     image: 'images/portfolio4.jpg'
    // },
    project5: {
        title: 'Portfolio Website',
        description: 'This portfolio itself — a fully custom-designed and developed responsive portfolio with dark/light mode, particle animations, custom cursor, smooth scroll reveals, and a working contact form.',
        tech: ['HTML', 'CSS', 'JavaScript', 'Swiper', 'ScrollReveal'],
        link: 'https://github.com/Fawad36',
        image: 'images/portfolio5.jpg'
    },
//     project6: {
//         title: 'Karyana Enterprise v3.0',
//         description: 'A comprehensive Flask-based grocery store management web app with role-based authentication, POS system, udhaar/credit tracking, employee management, WhatsApp invoice integration, and loyalty points system.',
//         tech: ['Python', 'Flask', 'SQLAlchemy', 'WhatsApp API', 'Jinja2'],
//         link: 'https://github.com/Fawad36',
//         image: 'images/portfolio6.jpg'
//     }
};

document.querySelectorAll('.portfolio-box').forEach(box => {
    box.addEventListener('click', (e) => {
        if (e.target.closest('.project-link')) return;
        const id = box.getAttribute('data-modal');
        const proj = projects[id];
        if (!proj) return;

        modalBody.innerHTML = `
            <img src="${proj.image}" alt="${proj.title}" loading="lazy">
            <h3>${proj.title}</h3>
            <p>${proj.description}</p>
            <ul class="tech-list">${proj.tech.map(t => `<li>${t}</li>`).join('')}</ul>
            <a href="${proj.link}" target="_blank" rel="noopener" class="btn btn-primary">
                View on GitHub <i class='bx bxl-github'></i>
            </a>
        `;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });
});

function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = '';
}

closeBtn.addEventListener('click', closeModal);
window.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

/* ==========================================
   SWIPER
   ========================================== */
new Swiper('.mySwiper', {
    slidesPerView: 1,
    spaceBetween: 40,
    loop: true,
    grabCursor: true,
    autoplay: { delay: 5000, disableOnInteraction: false },
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' }
});

/* ==========================================
   SCROLL REVEAL
   ========================================== */
ScrollReveal({ distance: '50px', duration: 800, easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)', reset: false });

ScrollReveal().reveal('.home-content', { origin: 'left', delay: 200 });
ScrollReveal().reveal('.home-img', { origin: 'right', delay: 400 });
ScrollReveal().reveal('.home-stats', { origin: 'bottom', delay: 600 });
ScrollReveal().reveal('.heading', { origin: 'top', delay: 100 });
ScrollReveal().reveal('.about-img', { origin: 'left', delay: 200 });
ScrollReveal().reveal('.about-content', { origin: 'right', delay: 300 });
ScrollReveal().reveal('.services-box', { origin: 'bottom', delay: 100, interval: 100 });
ScrollReveal().reveal('.skill-card', { origin: 'bottom', delay: 100, interval: 80 });
ScrollReveal().reveal('.portfolio-box', { origin: 'bottom', delay: 100, interval: 80 });
ScrollReveal().reveal('.testimonial-container', { origin: 'bottom', delay: 200 });
ScrollReveal().reveal('.contact form', { origin: 'bottom', delay: 200 });

/* ==========================================
   CONTACT FORM
   ========================================== */
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    const messageDiv = document.getElementById('form-message');
    const submitBtn = document.getElementById('submit-btn');
    const previewDiv = document.getElementById('form-preview');
    const previewSubject = document.getElementById('preview-subject');
    const previewMessage = document.getElementById('preview-message');

    if (!form) return;

    const inputs = form.querySelectorAll('input, textarea');

    inputs.forEach(input => {
        input.addEventListener('input', validateField);
        input.addEventListener('blur', validateField);
    });

    function validateField(e) {
        const field = e.target;
        const errorId = field.id + '-error';
        const errorSpan = document.getElementById(errorId);
        if (!errorSpan) return;

        let isValid = true, msg = '';

        if (field.hasAttribute('required') && !field.value.trim()) {
            isValid = false; msg = 'This field is required.';
        } else if (field.type === 'email' && field.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
            isValid = false; msg = 'Please enter a valid email.';
        } else if (field.type === 'tel' && field.value && !/^\+[1-9]\d{6,14}$/.test(field.value.replace(/[\s\-\(\)]/g, ''))) {
            isValid = false; msg = 'Enter a valid international number with country code (e.g., +1234567890).';
        }

        errorSpan.textContent = isValid ? '' : msg;
        errorSpan.style.display = isValid ? 'none' : 'block';

        // Live preview
        const subjectEl = document.getElementById('subject');
        const msgEl = document.getElementById('message');
        if (subjectEl && msgEl && subjectEl.value && msgEl.value) {
            previewSubject.textContent = subjectEl.value;
            previewMessage.textContent = msgEl.value;
            previewDiv.style.display = 'block';
        } else {
            previewDiv.style.display = 'none';
        }
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        let isFormValid = true;
        inputs.forEach(input => {
            input.dispatchEvent(new Event('blur'));
            const errEl = document.getElementById(input.id + '-error');
            if (errEl && errEl.textContent) isFormValid = false;
        });

        if (!isFormValid) {
            showMessage('Please fix the errors above before submitting.', 'orange');
            return;
        }

        const formData = new FormData(form);
        formData.append('access_key', 'be8a837e-e0c8-4f71-a0dc-01e5ee3e1a46');

        submitBtn.disabled = true;
        submitBtn.value = 'Sending…';
        messageDiv.style.display = 'none';
        previewDiv.style.display = 'none';

        fetch('https://api.web3forms.com/submit', { method: 'POST', body: formData })
            .then(r => r.json())
            .then(data => {
                if (data.success) {
                    showMessage('Message sent! 🚀 I\'ll reply soon.', 'green');
                    form.reset();
                } else {
                    showMessage('Something went wrong. Try again or WhatsApp karo! Error: ' + (data.message || 'Unknown'), '#ef4444');
                }
            })
            .catch(() => {
                showMessage('Network error! Check your connection and try again.', '#ef4444');
            })
            .finally(() => {
                submitBtn.disabled = false;
                submitBtn.value = 'Send Message →';
            });
    });

    function showMessage(text, color) {
        messageDiv.textContent = text;
        messageDiv.style.color = '#fff';
        messageDiv.style.background = color === 'green' ? '#10b981' : color;
        messageDiv.style.display = 'block';
    }
});

/* ==========================================
   SMOOTH PARALLAX ON HOME IMAGE
   ========================================== */
const homeImgEl = document.querySelector('.home-img img');
if (homeImgEl) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        if (scrolled < window.innerHeight) {
            homeImgEl.style.transform = `translateY(${scrolled * 0.2}px)`;
        }
    }, { passive: true });
}

/* ==========================================
   PROFESSION BOX COUNTER ROTATE
   ========================================== */
(function() {
    const box = document.querySelector('.profession-box');
    if (!box) return;
    let deg = 0;
    const professions = box.querySelectorAll('.profession');

    // Counter-rotate text so it stays upright
    function updateProfessions() {
        professions.forEach(p => {
            p.style.transform = `rotate(calc(360deg / 4 * var(--i))) `;
        });
    }

    // Animation is CSS-driven, just ensure counter-rotation via CSS
    // Items counter-rotate already via CSS animation if needed
})();

/* ==========================================
   EMAIL TEMPLATES
   ========================================== */
(function initEmailTemplates() {
    const templates = {
        hire: {
            subject: 'Job Opportunity / Freelance Project',
            message: `Hi Fawad,

I came across your portfolio and I'm impressed by your work!

I'd like to discuss a potential opportunity with you. Here are some details:

Role/Project: [Describe the role or project]
Duration: [Timeline]
Budget: [If applicable]

Looking forward to hearing from you!

Best regards,
[Your Name]`
        },
        project: {
            subject: 'Collaboration Proposal — Let\'s Build Something!',
            message: `Hi Fawad,

I'd love to collaborate with you on a project!

Project Idea: [Describe your idea]
Tech Stack in mind: [e.g. React, Node.js, Python]
My role would be: [Designer / PM / Co-developer]

I think we could build something amazing together. Let me know if you're interested!

Best,
[Your Name]`
        },
        feedback: {
            subject: 'Hello from [Your Name]! 👋',
            message: `Hi Fawad,

I just visited your portfolio and wanted to reach out!

[Your message here — feedback, question, or just saying hi!]

Keep up the great work!

Cheers,
[Your Name]`
        }
    };

    const cards = document.querySelectorAll('.template-card');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');

    cards.forEach(card => {
        card.addEventListener('click', () => {
            // Remove active from all
            cards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');

            const key = card.getAttribute('data-template');
            const tmpl = templates[key];
            if (!tmpl || !subjectInput || !messageInput) return;

            // Animate fill
            subjectInput.value = '';
            messageInput.value = '';

            typeIntoField(subjectInput, tmpl.subject, () => {
                messageInput.value = tmpl.message;
                // Trigger input events so preview updates
                subjectInput.dispatchEvent(new Event('input'));
                messageInput.dispatchEvent(new Event('input'));
                // Scroll to form
                document.getElementById('contactForm').scrollIntoView({ behavior: 'smooth', block: 'center' });
            });
        });
    });

    function typeIntoField(el, text, cb) {
        let i = 0;
        el.focus();
        const interval = setInterval(() => {
            el.value = text.substring(0, i + 1);
            i++;
            if (i >= text.length) {
                clearInterval(interval);
                if (cb) cb();
            }
        }, 30);
    }
})();

/* ==========================================
   SVG GRADIENT DEFS FOR ORBS
   ========================================== */
(function injectSVGDefs() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '0');
    svg.setAttribute('height', '0');
    svg.style.position = 'absolute';
    svg.innerHTML = `
        <defs>
            <linearGradient id="orbGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#6366f1"/>
                <stop offset="50%" stop-color="#8b5cf6"/>
                <stop offset="100%" stop-color="#06b6d4"/>
            </linearGradient>
        </defs>`;
    document.body.prepend(svg);
})();

/* ==========================================
   SKILLS ORB — ANIMATE ON SCROLL
   ========================================== */
function animateOrbs() {
    const circumference = 2 * Math.PI * 52; // r=52
    document.querySelectorAll('.orb-fill').forEach(circle => {
        const pct = parseFloat(circle.getAttribute('data-pct')) || 0;
        const offset = circumference - (pct / 100) * circumference;
        circle.style.strokeDasharray = circumference;
        circle.style.strokeDashoffset = circumference;
        setTimeout(() => {
            circle.style.strokeDashoffset = offset;
        }, 200);
    });
}

const skillsEl = document.querySelector('#skills');
if (skillsEl) {
    let orbsAnimated = false;
    new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !orbsAnimated) {
            orbsAnimated = true;
            animateOrbs();
        }
    }, { threshold: 0.15 }).observe(skillsEl);
}

/* ==========================================
   SKILL TABS FILTER
   ========================================== */
(function initSkillTabs() {
    const tabs = document.querySelectorAll('.skill-tab');
    const orbs = document.querySelectorAll('.skill-orb');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const cat = tab.getAttribute('data-cat');

            orbs.forEach((orb, i) => {
                const orbCat = orb.getAttribute('data-cat');
                const show = cat === 'all' || orbCat === cat;
                if (show) {
                    orb.classList.remove('hidden');
                    orb.style.animation = `fadeInUp .5s ease ${i * 0.06}s both`;
                } else {
                    orb.classList.add('hidden');
                }
            });

            // Re-animate orbs that are now visible
            setTimeout(animateOrbs, 100);
        });
    });
})();

/* ==========================================
   3D TILT ON CARDS
   ========================================== */
(function init3DTilt() {
    const tiltEls = document.querySelectorAll('.services-box, .skill-card, .template-card');

    tiltEls.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const cx = rect.width / 2;
            const cy = rect.height / 2;
            const rotX = ((y - cy) / cy) * -8;
            const rotY = ((x - cx) / cx) * 8;
            el.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-8px)`;
        });

        el.addEventListener('mouseleave', () => {
            el.style.transform = '';
            el.style.transition = 'transform .5s var(--ease-smooth)';
            setTimeout(() => el.style.transition = '', 500);
        });
    });
})();

/* ==========================================
   MAGNETIC BUTTONS
   ========================================== */
(function initMagnetic() {
    document.querySelectorAll('.btn-primary, .btn-outline').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px) translateY(-3px)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });
})();

/* ==========================================
   TECH CLOUD STAGGER DELAY
   ========================================== */
document.querySelectorAll('.tech-cloud span').forEach((span, i) => {
    span.style.setProperty('--delay', `${i * 0.3}s`);
    span.style.animationDelay = `${i * 0.15}s`;
});

/* ==========================================
   UPDATED CONTACT FORM JS (no phone)
   ========================================== */
(function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const messageDiv = document.getElementById('form-message');
    const submitBtn = document.getElementById('submit-btn');
    const previewDiv = document.getElementById('form-preview');
    const previewSubject = document.getElementById('preview-subject');
    const previewMessage = document.getElementById('preview-message');

    const fields = [
        { id: 'from_name', validate: v => v.trim().length >= 2 ? '' : 'Please enter your full name.' },
        { id: 'from_email', validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Please enter a valid email.' },
        { id: 'subject', validate: v => v.trim().length >= 3 ? '' : 'Subject is too short.' },
        { id: 'message', validate: v => v.trim().length >= 10 ? '' : 'Message must be at least 10 characters.' },
    ];

    fields.forEach(({ id, validate }) => {
        const input = document.getElementById(id);
        if (!input) return;
        input.addEventListener('input', () => {
            const errEl = document.getElementById(id + '-error');
            if (errEl) {
                const msg = validate(input.value);
                errEl.textContent = msg;
                errEl.style.display = msg ? 'block' : 'none';
            }
            // Live preview
            const subEl = document.getElementById('subject');
            const msgEl = document.getElementById('message');
            if (subEl && msgEl && subEl.value.trim() && msgEl.value.trim()) {
                if (previewSubject) previewSubject.textContent = subEl.value;
                if (previewMessage) previewMessage.textContent = msgEl.value.substring(0, 120) + (msgEl.value.length > 120 ? '…' : '');
                if (previewDiv) previewDiv.style.display = 'block';
            } else {
                if (previewDiv) previewDiv.style.display = 'none';
            }
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;
        fields.forEach(({ id, validate }) => {
            const input = document.getElementById(id);
            if (!input) return;
            const msg = validate(input.value);
            const errEl = document.getElementById(id + '-error');
            if (errEl) { errEl.textContent = msg; errEl.style.display = msg ? 'block' : 'none'; }
            if (msg) valid = false;
        });
        if (!valid) { showMsg('Please fix the errors above.', '#ef4444'); return; }

        const fd = new FormData(form);
        fd.append('access_key', 'be8a837e-e0c8-4f71-a0dc-01e5ee3e1a46');

        submitBtn.disabled = true;
        submitBtn.classList.add('loading');
        submitBtn.querySelector('.btn-text').textContent = 'Sending…';
        if (messageDiv) messageDiv.style.display = 'none';

        fetch('https://api.web3forms.com/submit', { method: 'POST', body: fd })
            .then(r => r.json())
            .then(data => {
                if (data.success) {
                    showMsg('Message sent! 🚀 I\'ll reply soon.', '#10b981');
                    form.reset();
                    if (previewDiv) previewDiv.style.display = 'none';
                } else {
                    showMsg('Something went wrong. Try WhatsApp instead!', '#ef4444');
                }
            })
            .catch(() => showMsg('Network error. Check your connection!', '#ef4444'))
            .finally(() => {
                submitBtn.disabled = false;
                submitBtn.classList.remove('loading');
                submitBtn.querySelector('.btn-text').textContent = 'Send Message';
            });
    });

    function showMsg(text, bg) {
        if (!messageDiv) return;
        messageDiv.textContent = text;
        messageDiv.style.background = bg;
        messageDiv.style.color = '#fff';
        messageDiv.style.display = 'block';
    }
})();

/* ==========================================
   SECTION ENTRANCE — COUNTER NUMBERS
   ========================================== */
function animateCounter(el, target, duration) {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
        start += step;
        if (start >= target) { el.textContent = target; clearInterval(timer); return; }
        el.textContent = target % 1 !== 0 ? start.toFixed(1) : Math.floor(start);
    }, 16);
}

const statsEl = document.querySelector('.home-stats');
if (statsEl) {
    let counted = false;
    new IntersectionObserver(entries => {
        if (entries[0].isIntersecting && !counted) {
            counted = true;
            statsEl.querySelectorAll('.stat-num').forEach(el => {
                const val = parseFloat(el.textContent);
                if (!isNaN(val)) animateCounter(el, val, 1500);
            });
        }
    }, { threshold: .5 }).observe(statsEl);
}

/* ==========================================
   PAGE LOAD SMOOTH REVEAL
   ========================================== */
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity .6s ease';
    requestAnimationFrame(() => {
        document.body.style.opacity = '1';
    });
});
