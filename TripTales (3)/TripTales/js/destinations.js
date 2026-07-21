// ============================================================
// Trip Tales — destinations.js
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('dest-grid');
  const searchInput = document.getElementById('dest-search');
  const chips = document.querySelectorAll('.filter-chip');
  const noResults = document.getElementById('no-results');
  if (!grid || typeof TRIP_TALES_DESTINATIONS === 'undefined') return;

  let activeCat = 'All';

  // Pre-fill search if arrived via ?place=
  const params = new URLSearchParams(window.location.search);
  if (params.get('place')) searchInput.value = params.get('place');

  function render() {
    const term = searchInput.value.trim().toLowerCase();
    const filtered = TRIP_TALES_DESTINATIONS.filter(d => {
      const matchesCat = activeCat === 'All' || d.category === activeCat;
      const matchesTerm = !term || d.name.toLowerCase().includes(term) || d.state.toLowerCase().includes(term);
      return matchesCat && matchesTerm;
    });
    grid.innerHTML = filtered.map(destCardHTML).join('');
    noResults.style.display = filtered.length ? 'none' : 'block';
    grid.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
  }

  searchInput && searchInput.addEventListener('input', render);
  chips.forEach(chip => chip.addEventListener('click', () => {
    chips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    activeCat = chip.dataset.cat;
    render();
  }));

  render();
});
