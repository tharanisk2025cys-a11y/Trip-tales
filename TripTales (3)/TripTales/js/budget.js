// ============================================================
// Trip Tales — budget.js
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  const calcBtn = document.getElementById('b-calc');
  if (!calcBtn) return;

  const ids = ['b-hotel', 'b-food', 'b-transport', 'b-shopping', 'b-other'];
  const labels = { 'b-hotel': 'Hotel', 'b-food': 'Food', 'b-transport': 'Transport', 'b-shopping': 'Shopping', 'b-other': 'Other' };
  const fmt = n => '₹' + Number(n).toLocaleString('en-IN');

  function calculate() {
    const travelers = Math.max(1, Number(document.getElementById('b-travelers').value) || 1);
    const values = ids.map(id => Math.max(0, Number(document.getElementById(id).value) || 0));
    const total = values.reduce((a, b) => a + b, 0);
    const perPerson = total / travelers;

    document.getElementById('b-total').textContent = fmt(total);
    document.getElementById('b-per-person').textContent = `${fmt(Math.round(perPerson))} per person`;

    const breakdown = document.getElementById('b-breakdown');
    breakdown.innerHTML = ids.map((id, i) => {
      const val = values[i];
      const pct = total > 0 ? Math.round((val / total) * 100) : 0;
      return `<div class="row"><span>${labels[id]}</span><span>${fmt(val)} (${pct}%)</span></div>
              <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>`;
    }).join('');
  }

  calcBtn.addEventListener('click', calculate);
  ids.forEach(id => document.getElementById(id).addEventListener('input', calculate));
  document.getElementById('b-travelers').addEventListener('input', calculate);
  calculate();
});
