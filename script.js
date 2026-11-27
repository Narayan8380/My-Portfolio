// Mobile menu
const nav = document.getElementById('nav');
const menuBtn = document.getElementById('menuBtn');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
}
menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

// Active nav link
const links = [...nav.querySelectorAll('a')];
const secs = links.map(a => document.querySelector(a.getAttribute('href')));

function onScroll() {
  let cur = 0;
  secs.forEach((s, i) => {
    if (s && window.scrollY >= s.offsetTop - 120) cur = i;
  });
  links.forEach((a, i) => a.classList.toggle('active', i === cur));
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Footer year
document.getElementById('yr').textContent = new Date().getFullYear();