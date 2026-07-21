// ============================================================
// Trip Tales — hotels.js
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('hotel-grid');
  if (!grid) return;

  const hotels = [
    { name: 'Nilgiri Ridge Resort', place: 'Ooty', rating: 4.6, price: 4200, amenities: ['Free Wi-Fi', 'Breakfast', 'Mountain View'], img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=700&auto=format&fit=crop' },
    { name: 'Palm Grove Beach Stay', place: 'Goa', rating: 4.4, price: 5500, amenities: ['Pool', 'Beach Access', 'Bar'], img: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=700&auto=format&fit=crop' },
    { name: 'Snowline Cottages', place: 'Manali', rating: 4.7, price: 3800, amenities: ['Bonfire', 'Free Wi-Fi', 'Heater'], img: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=700&auto=format&fit=crop' },
    { name: 'Backwater Houseboat Stay', place: 'Kerala', rating: 4.8, price: 7200, amenities: ['All Meals', 'Private Deck', 'AC'], img: 'https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?q=80&w=700&auto=format&fit=crop' },
    { name: 'Heritage Haveli Jaipur', place: 'Jaipur', rating: 4.5, price: 4600, amenities: ['Rooftop', 'Free Wi-Fi', 'Breakfast'], img: 'https://images.unsplash.com/photo-1587987094817-90aca42dcf76?q=80&w=700&auto=format&fit=crop' },
    { name: 'Royal Palace View Inn', place: 'Mysore', rating: 4.3, price: 3200, amenities: ['Free Wi-Fi', 'Parking', 'AC'], img: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=700&auto=format&fit=crop' }
  ];

  grid.innerHTML = hotels.map(h => `
    <div class="dest-card reveal">
      <div class="thumb">
        <img src="${h.img}" alt="${h.name}" loading="lazy">
        <span class="price-tag">₹${h.price.toLocaleString('en-IN')}/night</span>
      </div>
      <div class="perforation"></div>
      <div class="body">
        <h3>${h.name}</h3>
        <div class="loc">📍 ${h.place} · ⭐ ${h.rating}</div>
        <p class="desc">${h.amenities.join(' · ')}</p>
        <button class="btn btn-primary btn-block book-btn" data-name="${h.name}" style="margin-top:14px;">Book Now</button>
      </div>
    </div>`).join('');

  grid.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));

  grid.querySelectorAll('.book-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      window.showToast && window.showToast(`This is a demo — booking for "${btn.dataset.name}" isn't connected yet.`);
    });
  });
});
