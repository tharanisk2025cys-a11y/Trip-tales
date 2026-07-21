// ============================================================
// Trip Tales — planner.js
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // ---------- Transport option selection ----------
  document.querySelectorAll('.transport-opt').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.transport-opt').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      opt.querySelector('input').checked = true;
    });
  });

  // ---------- Sample itinerary content blocks ----------
  const activityPool = [
    ['Arrival & check-in', 'Settle into your hotel and freshen up', 'Short walk around the neighborhood to get your bearings'],
    ['Famous attractions', 'Visit the top-rated sightseeing spot in town', 'Photo stop at a well-known viewpoint'],
    ['Local food trail', 'Try a signature local dish for lunch', 'Evening street-food crawl near the main market'],
    ['Nature & scenery', 'Morning visit to a nearby lake, garden or trail', 'Sunset viewpoint before dinner'],
    ['Shopping', 'Browse the local bazaar for souvenirs', 'Pick up regional specialties to take home'],
    ['Culture & heritage', 'Explore a fort, palace or heritage site', 'Short guided walk through the old town'],
    ['Leisure day', 'Relax at the hotel or a nearby cafe', 'Optional spa or wellness activity'],
    ['Return journey', 'Check out and pack up', 'Head to the station/airport for your journey home']
  ];

  function buildItinerary(days, from, to, mode) {
    const blocks = [];
    for (let i = 0; i < days; i++) {
      let acts;
      if (i === 0) acts = ['Arrival in ' + to + ' via ' + mode.toLowerCase(), ...activityPool[0].slice(1)];
      else if (i === days - 1) acts = activityPool[7];
      else acts = activityPool[(i % 6) + 1];
      blocks.push({ day: i + 1, items: acts });
    }
    return blocks;
  }

  function renderItinerary(blocks, meta) {
    const out = document.getElementById('itinerary-output');
    let html = `<h3 style="margin-bottom:6px;">Your ${meta.days}-day trip: ${meta.from} → ${meta.to}</h3>
      <p style="color:var(--text-muted);margin-bottom:24px;font-size:0.9rem;">${meta.travelers} traveler(s) · by ${meta.mode} · budget ₹${Number(meta.budget).toLocaleString('en-IN')}</p>`;
    blocks.forEach(b => {
      html += `<div class="day-block"><div class="day-num">${b.day}</div><h4>Day ${b.day}</h4><ul>${b.items.map(i => `<li>${i}</li>`).join('')}</ul></div>`;
    });
    out.innerHTML = html;
    out.classList.add('show');
    out.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // ---------- Form validation + submit ----------
  const form = document.getElementById('planner-form');
  form && form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    const fields = ['from', 'to', 'travelers', 'budget', 'days', 'date'];
    fields.forEach(id => {
      const input = document.getElementById(id);
      const field = input.closest('.field');
      const err = field.querySelector('.error-msg');
      field.classList.remove('invalid');
      err.textContent = '';
      if (!input.value.trim()) {
        field.classList.add('invalid');
        err.textContent = 'This field is required';
        valid = false;
      } else if ((id === 'travelers' || id === 'budget' || id === 'days') && Number(input.value) <= 0) {
        field.classList.add('invalid');
        err.textContent = 'Enter a value greater than 0';
        valid = false;
      }
    });
    if (!valid) { window.showToast && window.showToast('Please fill in all fields correctly'); return; }

    const from = document.getElementById('from').value.trim();
    const to = document.getElementById('to').value.trim();
    const travelers = document.getElementById('travelers').value;
    const budget = document.getElementById('budget').value;
    const days = parseInt(document.getElementById('days').value, 10);
    const mode = document.querySelector('input[name="mode"]:checked').value;

    const blocks = buildItinerary(days, from, to, mode);
    renderItinerary(blocks, { from, to, travelers, budget, days, mode });
    window.showToast && window.showToast('Itinerary generated!');
  });

  // ---------- Travel checklist ----------
  const defaultItems = ['Passport / ID', 'Phone charger', 'Medicines', 'Water bottle', 'Camera'];
  const listEl = document.getElementById('checklist-items');
  let items = JSON.parse(sessionStorage.getItem('tt_checklist') || 'null') ||
    defaultItems.map(label => ({ label, done: false }));

  function saveItems() { sessionStorage.setItem('tt_checklist', JSON.stringify(items)); }

  function renderChecklist() {
    if (!listEl) return;
    listEl.innerHTML = items.map((it, idx) => `
      <div class="checklist-item ${it.done ? 'done' : ''}" data-idx="${idx}">
        <div class="check">${it.done ? '✓' : ''}</div>
        <span class="label">${it.label}</span>
        <span class="del">✕</span>
      </div>`).join('');
  }
  renderChecklist();

  listEl && listEl.addEventListener('click', (e) => {
    const row = e.target.closest('.checklist-item');
    if (!row) return;
    const idx = Number(row.dataset.idx);
    if (e.target.classList.contains('del')) {
      items.splice(idx, 1);
    } else {
      items[idx].done = !items[idx].done;
    }
    saveItems();
    renderChecklist();
  });

  const addBtn = document.getElementById('checklist-add');
  const addInput = document.getElementById('checklist-input');
  function addItem() {
    const val = addInput.value.trim();
    if (!val) return;
    items.push({ label: val, done: false });
    addInput.value = '';
    saveItems();
    renderChecklist();
  }
  addBtn && addBtn.addEventListener('click', addItem);
  addInput && addInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') addItem(); });
});
