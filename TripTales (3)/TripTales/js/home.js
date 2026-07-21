// ============================================================
// Trip Tales — home.js
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('featured-grid');
  if (!grid || typeof TRIP_TALES_DESTINATIONS === 'undefined') return;

  const featured = TRIP_TALES_DESTINATIONS.slice(0, 4);
  grid.innerHTML = featured.map(destCardHTML).join('');

  grid.querySelectorAll('.explore-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      window.location.href = `destinations.html?place=${encodeURIComponent(btn.dataset.name)}`;
    });
  });

  // re-trigger reveal observer for dynamically inserted cards
  const revealEls = grid.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.1 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }
});
