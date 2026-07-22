// ============================================================
//  Nail Bliss By Faith — App JavaScript
//  Handles: dynamic year, mobile menu, sticky nav,
//  scroll reveal, and gallery lightbox preview.
// ============================================================

// 1. Set current year in the footer dynamically
const yearEl = document.getElementById('year');
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}

// ─────────────────────────────────────────────────
// 2. Mobile Menu — Slide in / Slide out
// ─────────────────────────────────────────────────
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu    = document.getElementById('mobile-menu');
const hamburgerIcon = document.getElementById('hamburger-icon');

const ICON_HAMBURGER = 'M4 6h16M4 12h16M4 18h16';
const ICON_CLOSE     = 'M6 18L18 6M6 6l12 12';

function openMobileMenu() {
    mobileMenu.classList.remove('translate-x-full');
    mobileMenu.classList.add('translate-x-0');
    hamburgerIcon.setAttribute('d', ICON_CLOSE);
    document.body.style.overflow = 'hidden'; // prevent background scroll
}

function closeMobileMenu() {
    mobileMenu.classList.remove('translate-x-0');
    mobileMenu.classList.add('translate-x-full');
    hamburgerIcon.setAttribute('d', ICON_HAMBURGER);
    document.body.style.overflow = ''; // restore background scroll
}

if (mobileMenuBtn && mobileMenu && hamburgerIcon) {
    mobileMenuBtn.addEventListener('click', () => {
        const isOpened = mobileMenu.classList.contains('translate-x-0');
        isOpened ? closeMobileMenu() : openMobileMenu();
    });

    // Close when a nav link is tapped
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // Close on backdrop click (clicking outside the menu area)
    mobileMenu.addEventListener('click', (e) => {
        if (e.target === mobileMenu) closeMobileMenu();
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMobileMenu();
    });
}

// ─────────────────────────────────────────────────
// 3. Sticky Navbar — Transparent → Frosted glass
// ─────────────────────────────────────────────────
const navbar = document.getElementById('navbar');

const STICKY_CLASSES   = ['bg-white/80', 'backdrop-blur-md', 'shadow-md', 'shadow-rose-100/10', 'py-2'];
const UNSTICKY_CLASSES = ['bg-transparent', 'py-4'];

function handleNavScroll() {
    if (!navbar) return;
    if (window.scrollY > 40) {
        navbar.classList.remove(...UNSTICKY_CLASSES);
        navbar.classList.add(...STICKY_CLASSES);
    } else {
        navbar.classList.remove(...STICKY_CLASSES);
        navbar.classList.add(...UNSTICKY_CLASSES);
    }
}

window.addEventListener('scroll', handleNavScroll, { passive: true });

// ─────────────────────────────────────────────────
// 4. Scroll Reveal — Fade-in + Slide-up on enter
// ─────────────────────────────────────────────────
const revealElements = document.querySelectorAll('.reveal');

if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // fire once only
            }
        });
    }, {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
}

// ─────────────────────────────────────────────────
// 5. Gallery Lightbox — Simple image preview modal
// ─────────────────────────────────────────────────
(function initGalleryLightbox() {
    // Create modal overlay elements
    const overlay = document.createElement('div');
    overlay.id = 'gallery-lightbox';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Image Preview');
    overlay.style.cssText = `
        display: none;
        position: fixed;
        inset: 0;
        z-index: 9999;
        background: rgba(28, 25, 23, 0.92);
        backdrop-filter: blur(8px);
        align-items: center;
        justify-content: center;
        cursor: zoom-out;
        padding: 1rem;
    `;

    const img = document.createElement('img');
    img.id  = 'lightbox-img';
    img.alt = 'Nail Bliss By Faith — gallery preview';
    img.style.cssText = `
        max-width: 90vw;
        max-height: 85vh;
        border-radius: 1rem;
        object-fit: contain;
        box-shadow: 0 32px 80px rgba(0,0,0,0.7);
        cursor: default;
        transition: opacity 0.3s ease;
    `;

    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '&times;';
    closeBtn.setAttribute('aria-label', 'Close preview');
    closeBtn.style.cssText = `
        position: absolute;
        top: 1.25rem;
        right: 1.5rem;
        color: white;
        background: transparent;
        border: none;
        font-size: 2.5rem;
        line-height: 1;
        cursor: pointer;
        opacity: 0.7;
        transition: opacity 0.2s;
    `;
    closeBtn.addEventListener('mouseenter', () => closeBtn.style.opacity = '1');
    closeBtn.addEventListener('mouseleave', () => closeBtn.style.opacity = '0.7');

    overlay.appendChild(img);
    overlay.appendChild(closeBtn);
    document.body.appendChild(overlay);

    function openLightbox(src, alt) {
        img.src = src;
        img.alt = alt || 'Nail Bliss By Faith';
        overlay.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        overlay.style.display = 'none';
        img.src = '';
        document.body.style.overflow = '';
    }

    // Attach click handlers to gallery items
    document.querySelectorAll('#gallery .group').forEach(item => {
        const galleryImg = item.querySelector('img');
        if (!galleryImg) return;
        item.style.cursor = 'zoom-in';
        item.addEventListener('click', () => {
            openLightbox(galleryImg.src, galleryImg.alt);
        });
    });

    // Close on overlay/button click or Escape key
    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeLightbox(); });
    closeBtn.addEventListener('click', closeLightbox);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });
})();
