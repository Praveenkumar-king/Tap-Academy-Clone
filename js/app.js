// Core Application Logic - TAP Academy Clone

document.addEventListener('DOMContentLoaded', () => {
    initCursorParticles();
    initBackgroundGlow();
    initTestimonialsSlider();
    initFormHandlers();
});

// Canvas-Based Custom Cursor & Particle Trail
function initCursorParticles() {
    // Disable on touch screens
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

    // Create cursor divs
    const cursor = document.createElement('div');
    const cursorDot = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursorDot.className = 'custom-cursor-dot';
    document.body.appendChild(cursor);
    document.body.appendChild(cursorDot);

    // Create Particle Canvas
    const canvas = document.createElement('canvas');
    canvas.id = 'cursor-canvas';
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100vw';
    canvas.style.height = '100vh';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '99998';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    });

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    const particles = [];
    // Blue, Gold, and White particle sparks
    const colors = ['#00a8ff', '#ffc107', '#00d2ff', '#ffffff'];

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;

        // Spawn particles based on movement velocity
        const speed = Math.sqrt(Math.pow(e.movementX, 2) + Math.pow(e.movementY, 2));
        if (speed > 1) {
            const count = Math.min(Math.floor(speed / 4) + 1, 3);
            for (let i = 0; i < count; i++) {
                particles.push({
                    x: mouseX,
                    y: mouseY,
                    size: Math.random() * 3.5 + 1.5,
                    color: colors[Math.floor(Math.random() * colors.length)],
                    vx: (Math.random() - 0.5) * 2,
                    vy: (Math.random() - 0.5) * 2 - 0.6, // upward drift
                    alpha: 1,
                    decay: Math.random() * 0.02 + 0.015
                });
            }
        }
    });

    // Lagging cursor ring follower
    function animateCursor() {
        const delay = 0.14;
        cursorX += (mouseX - cursorX) * delay;
        cursorY += (mouseY - cursorY) * delay;
        cursor.style.left = `${cursorX}px`;
        cursor.style.top = `${cursorY}px`;
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Canvas particle render loop
    function updateParticles() {
        ctx.clearRect(0, 0, w, h);

        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.alpha -= p.decay;

            if (p.alpha <= 0) {
                particles.splice(i, 1);
                continue;
            }

            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.shadowBlur = 8;
            ctx.shadowColor = p.color;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
        requestAnimationFrame(updateParticles);
    }
    updateParticles();

    // Scale cursor on hover
    const hoverSelectors = 'a, button, input, textarea, select, .course-card, .trainer-card, .stat-box';
    document.addEventListener('mouseover', (e) => {
        if (e.target.closest(hoverSelectors)) {
            cursor.classList.add('hover');
        }
    });

    document.addEventListener('mouseout', (e) => {
        if (e.target.closest(hoverSelectors)) {
            cursor.classList.remove('hover');
        }
    });

    document.addEventListener('mousedown', () => {
        cursor.classList.add('click');
    });

    document.addEventListener('mouseup', () => {
        cursor.classList.remove('click');
    });
}

// Background Parallax Glow Blobs
function initBackgroundGlow() {
    const blobs = document.querySelectorAll('.glow-blob');
    if (blobs.length === 0) return;

    window.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        const w = window.innerWidth;
        const h = window.innerHeight;

        const moveX = ((clientX / w) - 0.5) * 30;
        const moveY = ((clientY / h) - 0.5) * 30;

        blobs.forEach((blob, idx) => {
            const multiplier = (idx + 1) * 0.4;
            const x = moveX * multiplier;
            const y = moveY * multiplier;

            if (blob.classList.contains('glow-blob-1')) {
                blob.style.transform = `translate(${x}px, ${y}px)`;
            } else if (blob.classList.contains('glow-blob-2')) {
                blob.style.transform = `translate(${x}px, ${y}px)`;
            } else {
                blob.style.transform = `translate(${-50 + x}%, ${-50 + y}%)`;
            }
        });
    });
}

// Testimonials Slider Card Carousel
function initTestimonialsSlider() {
    const track = document.getElementById('testimonials-track');
    const dotsContainer = document.getElementById('slider-dots');
    
    if (!track || !dotsContainer) return;

    const slides = Array.from(track.children);
    if (slides.length === 0) return;

    // Create navigation dots
    dotsContainer.innerHTML = slides.map((_, idx) => `
        <button class="slider-dot ${idx === 0 ? 'active' : ''}" data-index="${idx}" aria-label="Go to slide ${idx + 1}"></button>
    `).join('');

    const dots = Array.from(dotsContainer.children);

    dots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            const index = parseInt(dot.dataset.index);
            
            // Translate slide track
            track.style.transform = `translateX(-${index * 100}%)`;
            
            // Toggle active dots
            dots.forEach(d => d.classList.remove('active'));
            dot.classList.add('active');
        });
    });

    // Auto slide loop (every 5 seconds)
    let currentSlide = 0;
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        if (dots[currentSlide]) {
            dots[currentSlide].click();
        }
    }, 5000);
}

// Form Handlers & Toasts
function initFormHandlers() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Submission received! TAP Placement Desk will contact you shortly.', 'success');
            form.reset();
        });
    });
}

// Toast Notifier Utility
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container') || createToastContainer();
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    toast.innerHTML = `
        <div class="toast-content">
            <span class="toast-icon">${type === 'success' ? '✓' : 'ℹ'}</span>
            <span class="toast-message">${message}</span>
        </div>
        <button class="toast-close">&times;</button>
    `;

    container.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);

    const timer = setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 4000);

    toast.querySelector('.toast-close').addEventListener('click', () => {
        clearTimeout(timer);
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    });
}

function createToastContainer() {
    const container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
    return container;
}

window.showToast = showToast;
