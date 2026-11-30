/* ============================================================
   ZINING WANG · PERSONAL SITE · script.js
   ============================================================ */

// ---- Navbar hairline + reading progress on scroll ----
const navbar = document.getElementById('navbar');
const progress = document.getElementById('progress');
const onScroll = () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (progress) progress.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
};
const banner = document.querySelector('.banner');
const onScrollBrand = () => {
  if (!document.body.classList.contains('home') || !banner) return;
  document.body.classList.toggle('past-banner', window.scrollY > banner.offsetTop + banner.offsetHeight - 70);
};
window.addEventListener('scroll', onScrollBrand, { passive: true });
onScrollBrand();
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ---- Mobile menu ----
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger?.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ---- Scroll reveal ----
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const siblings = [...entry.target.parentElement.querySelectorAll('.reveal:not(.visible)')];
      const idx = siblings.indexOf(entry.target);
      setTimeout(() => entry.target.classList.add('visible'), idx * 70);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ---- Publication filter ----
const pubBtns  = document.querySelectorAll('.pub-btn');
const pubCards = document.querySelectorAll('.pub-card');
pubBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    pubBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    pubCards.forEach(card => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !show);
    });
  });
});

// ---- Active nav link on scroll ----
const sections = document.querySelectorAll('section[id]');
const navLinkEls = [...document.querySelectorAll('.nav-links a')].filter(a => a.getAttribute('href').startsWith('#'));
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinkEls.forEach(a => {
    a.classList.toggle('active-nav', a.getAttribute('href') === '#' + current);
  });
});

// ---- Photo fallback: monogram if the image is missing ----
const heroPhoto = document.getElementById('hero-photo');
heroPhoto?.addEventListener('error', () => {
  heroPhoto.style.display = 'none';
  const avatar = document.createElement('div');
  avatar.style.cssText = `
    width:100%;aspect-ratio:4/5;background:#e9eff7;
    display:flex;align-items:center;justify-content:center;
    font-family:'Source Serif 4',Georgia,serif;font-size:3rem;color:#777;
  `;
  avatar.textContent = 'ZW';
  heroPhoto.parentElement.appendChild(avatar);
});

// ---- Research cards: swipeable figures ----
document.querySelectorAll('.rcar').forEach((car) => {
  const track = car.querySelector('.rtrack');
  const slides = [...car.querySelectorAll('.rslide')];
  const dotsWrap = car.querySelector('.rdots');
  if (!track || slides.length < 2) { car.querySelectorAll('.rbtn').forEach((b) => b.remove()); return; }
  const current = () => Math.round(track.scrollLeft / track.clientWidth);
  const go = (i) => {
    const n = (i + slides.length) % slides.length;
    track.scrollTo({ left: n * track.clientWidth });
  };
  const dots = slides.map((_, i) => {
    const d = document.createElement('button');
    d.type = 'button'; d.className = 'rdot';
    d.setAttribute('aria-label', 'Figure ' + (i + 1));
    d.addEventListener('click', () => go(i));
    dotsWrap.appendChild(d);
    return d;
  });
  const mark = () => { const c = current(); dots.forEach((d, i) => d.classList.toggle('is-active', i === c)); };
  track.addEventListener('scroll', mark, { passive: true });
  car.querySelector('.rprev').addEventListener('click', () => go(current() - 1));
  car.querySelector('.rnext').addEventListener('click', () => go(current() + 1));
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') go(current() - 1);
    if (e.key === 'ArrowRight') go(current() + 1);
  });
  mark();
});

// ---- Click a figure to enlarge ----
(() => {
  const box = document.getElementById('lightbox');
  if (!box) return;
  const big = box.querySelector('img');
  const close = () => { box.hidden = true; big.removeAttribute('src'); };
  document.querySelectorAll('.rslide img').forEach((img) => {
    img.addEventListener('click', () => { big.src = img.src; big.alt = img.alt; box.hidden = false; });
  });
  box.addEventListener('click', close);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !box.hidden) close(); });
})();
