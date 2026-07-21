// ============================================================
// Trip Tales — map.js
// Google Maps / Distance Matrix integration point.
//
// This demo runs fully client-side with a lightweight distance
// estimator so the page works without an API key. To go live:
//   1. Get a Google Maps JavaScript API + Distance Matrix key.
//   2. Load the script: 
//        <script src="https://maps.googleapis.com/maps/api/js?key=YOUR_KEY&libraries=places"></script>
//   3. Replace estimateRoute() below with a real
//      google.maps.DistanceMatrixService request, and render a
//      google.maps.Map into #map-placeholder instead of the
//      placeholder markup.
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('map-search-btn');
  if (!btn) return;

  const fromInput = document.getElementById('map-from');
  const toInput = document.getElementById('map-to');
  const info = document.getElementById('map-route-info');
  const routeFrom = document.getElementById('route-from');
  const routeTo = document.getElementById('route-to');
  const routeDistance = document.getElementById('route-distance');
  const routeDuration = document.getElementById('route-duration');

  // Deterministic pseudo-distance so the same route always gives the same demo numbers
  function estimateRoute(from, to) {
    let seed = 0;
    const combo = (from + to).toLowerCase();
    for (let i = 0; i < combo.length; i++) seed = (seed * 31 + combo.charCodeAt(i)) % 9973;
    const distanceKm = 60 + (seed % 640);
    const avgSpeedKmh = 45;
    const hours = distanceKm / avgSpeedKmh;
    const h = Math.floor(hours);
    const m = Math.round((hours - h) * 60);
    return {
      distance: `${distanceKm} km`,
      duration: `${h}h ${m}m`
    };
  }

  btn.addEventListener('click', () => {
    const from = fromInput.value.trim();
    const to = toInput.value.trim();
    if (!from || !to) { window.showToast && window.showToast('Enter both a starting point and a destination'); return; }

    const route = estimateRoute(from, to);
    routeFrom.textContent = from;
    routeTo.textContent = to;
    routeDistance.textContent = route.distance;
    routeDuration.textContent = route.duration;
    info.style.display = 'flex';
    window.showToast && window.showToast('Route estimated');
  });
});
