/* ==========================================================================
   CHRISTMAS 2026 FESTIVE LAYER (see christmas.css for how to remove it)
   Adds snow, fairy lights, a Santa hat on the logo, a countdown, gift tags on
   the book cards, and points the "Free Drawing Pack" buttons at the Christmas
   pack form. Delete this file and the page goes back to normal.
   ========================================================================== */
(function () {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ---------- Point existing sign-up buttons at the Christmas pack ----------
    document.querySelectorAll('a[href="#email-signup"]').forEach((a) => {
        a.setAttribute('href', '#xmas-pack');
        if (a.closest('nav')) a.textContent = '🎁 Free Christmas Pack';
    });

    // ---------- Countdown to Christmas ----------
    const target = new Date(new Date().getFullYear(), 11, 25);
    const days = Math.ceil((target - new Date()) / 864e5);
    document.querySelectorAll('[data-xmas-days]').forEach((el) => {
        const wrap = el.closest('.xmas-countdown');
        if (days > 0 && days <= 40) {
            el.textContent = days;
            const label = wrap && wrap.querySelector('[data-xmas-days-label]');
            if (label) label.textContent = days === 1 ? 'sleep to Christmas' : 'sleeps to Christmas';
        } else if (wrap) {
            wrap.hidden = true;
        }
    });

    // ---------- Fairy lights under the header ----------
    const header = document.querySelector('.main-header');
    if (header) {
        const lights = document.createElement('div');
        lights.className = 'xmas-lights';
        lights.setAttribute('aria-hidden', 'true');
        const colours = ['#D81159', '#FFBC42', '#73D2DE', '#2CB191', '#ffffff'];
        const count = Math.max(12, Math.round(window.innerWidth / 70));
        for (let i = 0; i < count; i++) {
            const s = document.createElement('span');
            s.style.setProperty('--c', colours[i % colours.length]);
            s.style.setProperty('--d', (i % 5) * 0.45 + 's');
            lights.appendChild(s);
        }
        header.appendChild(lights);
    }

    // ---------- Santa hat on the logo ----------
    const logo = document.querySelector('.main-header .logo-container');
    if (logo) {
        logo.insertAdjacentHTML('beforeend',
            '<svg class="xmas-hat" viewBox="0 0 64 56" aria-hidden="true">' +
            '<path d="M6 44 C10 22 26 6 46 8 C40 16 42 30 52 40 Z" fill="#D81159" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/>' +
            '<rect x="2" y="40" width="54" height="12" rx="6" fill="#fff" stroke="#111" stroke-width="2.5"/>' +
            '<circle cx="50" cy="9" r="7" fill="#fff" stroke="#111" stroke-width="2.5"/></svg>');
    }

    // ---------- Gift tags on the book cards ----------
    // script.js rebuilds the cards on DOMContentLoaded, so tag them after that.
    function addGiftTags() {
        document.querySelectorAll('#products .product-card').forEach((card) => {
            if (card.querySelector('.xmas-gift-tag')) return;
            const tag = document.createElement('span');
            tag.className = 'xmas-gift-tag';
            tag.textContent = '🎁 Perfect stocking filler';
            card.appendChild(tag);
        });
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => setTimeout(addGiftTags, 0));
    } else {
        setTimeout(addGiftTags, 0);
    }

    // ---------- Gentle snowfall ----------
    if (reduceMotion) return;
    const canvas = document.createElement('canvas');
    canvas.className = 'xmas-snow';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    let w, h, flakes;
    function size() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = window.innerWidth;
        h = window.innerHeight;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        canvas.style.width = w + 'px';
        canvas.style.height = h + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const n = Math.round(Math.min(70, w / 18));
        flakes = Array.from({ length: n }, () => ({
            x: Math.random() * w,
            y: Math.random() * h,
            r: 1.2 + Math.random() * 2.6,
            v: 0.3 + Math.random() * 0.8,
            d: Math.random() * Math.PI * 2
        }));
    }
    size();
    window.addEventListener('resize', size);
    let t = 0;
    function frame() {
        t += 0.01;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
        for (const f of flakes) {
            f.y += f.v;
            f.x += Math.sin(t + f.d) * 0.4;
            if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w; }
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fill();
        }
        if (document.hidden) { running = false; return; }
        requestAnimationFrame(frame);
    }
    let running = true;
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden && !running) { running = true; requestAnimationFrame(frame); }
    });
    requestAnimationFrame(frame);
})();
