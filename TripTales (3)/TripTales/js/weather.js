// ============================================================
// Trip Tales — weather.js
//
// To go live: sign up for an OpenWeather API key, then replace
// simulateWeather() with a fetch to:
//   https://api.openweathermap.org/data/2.5/weather?q=CITY&units=metric&appid=YOUR_KEY
// and map the returned JSON fields onto the same UI elements below.
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('weather-btn');
  if (!btn) return;

  const input = document.getElementById('weather-search');
  const icons = ['☀️', '⛅', '🌦️', '🌧️', '⛈️', '🌤️'];
  const descriptions = ['Clear sky', 'Partly cloudy', 'Light showers', 'Rain', 'Thunderstorms', 'Mostly sunny'];

  function simulateWeather(city) {
    let seed = 0;
    for (let i = 0; i < city.length; i++) seed = (seed * 31 + city.charCodeAt(i)) % 997;
    const temp = 14 + (seed % 20);
    const idx = seed % icons.length;
    return {
      temp,
      feelsLike: temp + (seed % 3) - 1,
      icon: icons[idx],
      desc: descriptions[idx],
      humidity: 40 + (seed % 45),
      wind: 6 + (seed % 22)
    };
  }

  function render(city) {
    const w = simulateWeather(city);
    document.getElementById('w-icon').textContent = w.icon;
    document.getElementById('w-temp').textContent = `${w.temp}°C`;
    document.getElementById('w-place').textContent = city;
    document.getElementById('w-desc').textContent = w.desc;
    document.getElementById('w-humidity').textContent = `${w.humidity}%`;
    document.getElementById('w-wind').textContent = `${w.wind} km/h`;
    document.getElementById('w-feels').textContent = `${w.feelsLike}°C`;
  }

  btn.addEventListener('click', () => {
    const city = input.value.trim();
    if (!city) { window.showToast && window.showToast('Enter a city or destination'); return; }
    render(city);
  });
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') btn.click(); });

  render('Ooty');
});
