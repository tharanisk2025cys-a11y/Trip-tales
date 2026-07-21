// ============================================================
// Trip Tales — shared destination dataset
// ============================================================

const TRIP_TALES_DESTINATIONS = [
  {
    name: 'Ooty', state: 'Tamil Nadu', country: 'India', category: 'Hills',
    desc: 'Queen of the Nilgiris — tea gardens, toy train and cool misty mornings.',
    bestTime: 'Oct – Jun', cost: '₹6,000 / person', weather: '14°C – 22°C',
    img: 'https://images.unsplash.com/photo-1598091383021-15ddea10925d?q=80&w=700&auto=format&fit=crop'
  },
  {
    name: 'Goa', state: 'Goa', country: 'India', category: 'Beach',
    desc: 'Golden beaches, Portuguese lanes and the best nightlife on the coast.',
    bestTime: 'Nov – Feb', cost: '₹8,500 / person', weather: '24°C – 32°C',
    img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=700&auto=format&fit=crop'
  },
  {
    name: 'Manali', state: 'Himachal Pradesh', country: 'India', category: 'Hills',
    desc: 'Snow peaks, pine forests and adventure sports in the Kullu valley.',
    bestTime: 'Mar – Jun, Dec', cost: '₹9,000 / person', weather: '5°C – 18°C',
    img: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=700&auto=format&fit=crop'
  },
  {
    name: 'Kerala Backwaters', state: 'Kerala', country: 'India', category: 'Nature',
    desc: 'Houseboats gliding through palm-fringed canals in Alleppey and Kumarakom.',
    bestTime: 'Sep – Mar', cost: '₹10,500 / person', weather: '23°C – 31°C',
    img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=700&auto=format&fit=crop'
  },
  {
    name: 'Jaipur', state: 'Rajasthan', country: 'India', category: 'Heritage',
    desc: 'The Pink City — forts, palaces and bazaars steeped in royal history.',
    bestTime: 'Oct – Mar', cost: '₹7,200 / person', weather: '18°C – 28°C',
    img: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=700&auto=format&fit=crop'
  },
  {
    name: 'Mysore', state: 'Karnataka', country: 'India', category: 'Heritage',
    desc: 'Regal palaces, silk sarees and the famous Dasara festival.',
    bestTime: 'Oct – Feb', cost: '₹5,800 / person', weather: '20°C – 29°C',
    img: 'https://images.unsplash.com/photo-1600100397608-f0d4c26e5b53?q=80&w=700&auto=format&fit=crop'
  },
  {
    name: 'Kodaikanal', state: 'Tamil Nadu', country: 'India', category: 'Hills',
    desc: 'Princess of Hill Stations — lakes, waterfalls and pine-scented trails.',
    bestTime: 'Aug – Jun', cost: '₹6,500 / person', weather: '12°C – 21°C',
    img: 'https://images.unsplash.com/photo-1621789098261-89e4a8b3c649?q=80&w=700&auto=format&fit=crop'
  },
  {
    name: 'Shimla', state: 'Himachal Pradesh', country: 'India', category: 'Hills',
    desc: 'Colonial architecture, cedar forests and the iconic Mall Road.',
    bestTime: 'Mar – Jun, Dec – Jan', cost: '₹8,000 / person', weather: '8°C – 20°C',
    img: 'https://images.unsplash.com/photo-1626016570423-63d7ee7ae6df?q=80&w=700&auto=format&fit=crop'
  }
];

function destCardHTML(d) {
  return `
    <div class="dest-card reveal">
      <div class="thumb">
        <img src="${d.img}" alt="${d.name}, ${d.state}" loading="lazy">
        <span class="price-tag">${d.cost}</span>
      </div>
      <div class="perforation"></div>
      <div class="body">
        <h3>${d.name}</h3>
        <div class="loc">📍 ${d.state}, India</div>
        <p class="desc">${d.desc}</p>
        <div class="meta-row">
          <div><strong>${d.bestTime}</strong>Best time</div>
          <div><strong>${d.weather}</strong>Weather</div>
        </div>
        <button class="btn btn-outline btn-block explore-btn" data-name="${d.name}">Explore →</button>
      </div>
    </div>`;
}
