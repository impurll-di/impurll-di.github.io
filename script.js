// ─── Year ───
document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});

// ─── Reveal on scroll ───
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  },
  { rootMargin: '-80px 0px', threshold: 0.05 }
);
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// Stagger card reveals slightly
document.querySelectorAll('.grid .card').forEach((card, i) => {
  card.style.setProperty('--delay', `${(i % 4) * 0.08}s`);
});
document.querySelectorAll('.services-grid .service').forEach((s, i) => {
  s.style.setProperty('--delay', `${i * 0.06}s`);
});

// ─── Hero parallax (scroll) ───
const hero = document.querySelector('[data-parallax]');
const blobs = document.querySelector('[data-blobs]');
if (hero && blobs) {
  let raf = 0;
  const update = () => {
    raf = 0;
    const rect = hero.getBoundingClientRect();
    const h = rect.height;
    const progress = Math.min(1, Math.max(0, -rect.top / h));
    blobs.style.transform = `translateY(${progress * 50}%)`;
    blobs.style.opacity = String(1 - progress);
  };
  window.addEventListener(
    'scroll',
    () => { if (!raf) raf = requestAnimationFrame(update); },
    { passive: true }
  );
  update();
}
