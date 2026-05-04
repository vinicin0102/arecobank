/* ===== Areco+ Open Bank – Landing Page Script ===== */
document.addEventListener('DOMContentLoaded', () => {

    /* ----- PRELOADER ----- */
    const preloader = document.getElementById('preloader');
    const skipBtn = document.getElementById('skip-preloader');
    const hidePreloader = () => preloader.classList.add('hidden');
    skipBtn.addEventListener('click', hidePreloader);
    setTimeout(hidePreloader, 2600);

    /* ----- CUSTOM CURSOR ----- */
    const cursorOuter = document.getElementById('cursor-outer');
    const cursorInner = document.getElementById('cursor-inner');
    if (window.matchMedia('(pointer:fine)').matches && cursorOuter && cursorInner) {
        let mx = 0, my = 0, ox = 0, oy = 0;
        document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
        const interactives = 'a,button,input,select,.service-card,.dot';
        document.addEventListener('mouseover', e => { if (e.target.closest(interactives)) document.body.classList.add('cursor-hover'); });
        document.addEventListener('mouseout', e => { if (e.target.closest(interactives)) document.body.classList.remove('cursor-hover'); });
        (function animCursor() {
            ox += (mx - ox) * 0.12; oy += (my - oy) * 0.12;
            cursorOuter.style.left = ox + 'px'; cursorOuter.style.top = oy + 'px';
            cursorInner.style.left = mx + 'px'; cursorInner.style.top = my + 'px';
            requestAnimationFrame(animCursor);
        })();
    }

    /* ----- PARTICLES CANVAS ----- */
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [], W, H;
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 25 : 60;

    function resizeCanvas() {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
        constructor() { this.reset(); }
        reset() {
            this.x = Math.random() * W;
            this.y = Math.random() * H;
            this.r = Math.random() * 1.5 + 0.5;
            this.vy = -(Math.random() * 0.3 + 0.1);
            this.vx = (Math.random() - 0.5) * 0.2;
            this.alpha = Math.random() * 0.4 + 0.1;
            this.life = Math.random() * 400 + 200;
            this.age = 0;
        }
        update() {
            this.x += this.vx; this.y += this.vy; this.age++;
            if (this.age > this.life || this.y < -10 || this.x < -10 || this.x > W + 10) this.reset();
        }
        draw() {
            const fade = 1 - this.age / this.life;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(212,175,55,${this.alpha * fade})`;
            ctx.fill();
        }
    }

    for (let i = 0; i < particleCount; i++) particles.push(new Particle());
    (function animParticles() {
        ctx.clearRect(0, 0, W, H);
        particles.forEach(p => { p.update(); p.draw(); });
        requestAnimationFrame(animParticles);
    })();

    /* ----- HEADER SCROLL ----- */
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });

    /* ----- MOBILE MENU ----- */
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        mobileMenu.classList.toggle('open');
    });
    mobileMenu.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            mobileMenu.classList.remove('open');
        });
    });

    /* ----- HERO TYPING EFFECT ----- */
    const titleLines = document.querySelectorAll('.title-line');
    setTimeout(() => {
        titleLines.forEach((line, i) => {
            setTimeout(() => {
                line.textContent = line.dataset.text;
                line.classList.add('visible');
            }, i * 600);
        });
    }, 2800);

    /* ----- SCROLL ANIMATIONS (IntersectionObserver) ----- */
    const animElements = document.querySelectorAll('[data-animate]');
    const animObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => entry.target.classList.add('in-view'), delay);
                animObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    animElements.forEach(el => animObserver.observe(el));

    /* ----- COUNTER ANIMATION ----- */
    const statNumbers = document.querySelectorAll('.stat-number');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.target);
                let current = 0;
                const step = target / 60;
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) { current = target; clearInterval(timer); }
                    el.textContent = Math.round(current);
                }, 25);
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });
    statNumbers.forEach(el => counterObserver.observe(el));

    /* ----- CARD GLARE / TILT EFFECT ----- */
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            card.style.setProperty('--glare-x', x + '%');
            card.style.setProperty('--glare-y', y + '%');
            const rotateY = ((x - 50) / 50) * 4;
            const rotateX = ((50 - y) / 50) * 4;
            card.style.transform = `translateY(-8px) perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    /* ----- TIMELINE LINE FILL ----- */
    const timelineFill = document.querySelector('.timeline-line-fill');
    const timelineItems = document.querySelectorAll('.timeline-item');
    if (timelineFill) {
        const tlObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                }
            });
        }, { threshold: 0.3 });
        timelineItems.forEach(item => tlObserver.observe(item));
        const tlSection = document.getElementById('diferenciais');
        const tlSectionObs = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                timelineFill.style.height = '100%';
            }
        }, { threshold: 0.2 });
        if (tlSection) tlSectionObs.observe(tlSection);
    }

    /* ----- TESTIMONIALS CAROUSEL ----- */
    const track = document.querySelector('.testimonials-track');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    const totalSlides = document.querySelectorAll('.testimonial-slide').length;

    function goToSlide(i) {
        currentSlide = i;
        track.style.transform = `translateX(-${i * 100}%)`;
        dots.forEach((d, idx) => d.classList.toggle('active', idx === i));
    }
    dots.forEach(d => d.addEventListener('click', () => goToSlide(parseInt(d.dataset.index))));
    setInterval(() => goToSlide((currentSlide + 1) % totalSlides), 5000);

    /* ----- FORM SUBMISSION → WhatsApp / Site ----- */
    const form = document.getElementById('contact-form');
    form.addEventListener('submit', e => {
        e.preventDefault();
        const name = document.getElementById('form-name').value;
        const phone = document.getElementById('form-phone').value;
        const service = document.getElementById('form-service').value;
        const value = document.getElementById('form-value').value;
        const msg = encodeURIComponent(
            `Olá! Sou ${name}. Tenho interesse em: ${service}. Telefone: ${phone}. Valor estimado: R$ ${value || 'a definir'}.`
        );
        window.open(`https://wa.me/5511995076662?text=${msg}`, '_blank');
    });

    /* ----- FORM RIPPLE EFFECT ----- */
    const submitBtn = document.querySelector('.btn-submit');
    submitBtn.addEventListener('click', function (e) {
        const ripple = this.querySelector('.btn-ripple');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
        ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
        ripple.style.animation = 'none';
        ripple.offsetHeight;
        ripple.style.animation = 'ripple .6s linear';
    });

    /* ----- SMOOTH SCROLL FOR NAV LINKS ----- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', e => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

});
