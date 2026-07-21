// ============================================================
// Trip Tales — contact.js
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setError(id, msg) {
    const input = document.getElementById(id);
    const field = input.closest('.field');
    field.classList.toggle('invalid', !!msg);
    field.querySelector('.error-msg').textContent = msg || '';
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const name = document.getElementById('c-name').value.trim();
    const email = document.getElementById('c-email').value.trim();
    const subject = document.getElementById('c-subject').value.trim();
    const message = document.getElementById('c-message').value.trim();

    if (!name) { setError('c-name', 'Please enter your name'); valid = false; } else setError('c-name', '');
    if (!email) { setError('c-email', 'Please enter your email'); valid = false; }
    else if (!emailRe.test(email)) { setError('c-email', 'Enter a valid email address'); valid = false; }
    else setError('c-email', '');
    if (!subject) { setError('c-subject', 'Please add a subject'); valid = false; } else setError('c-subject', '');
    if (!message || message.length < 10) { setError('c-message', 'Message should be at least 10 characters'); valid = false; } else setError('c-message', '');

    if (!valid) { window.showToast && window.showToast('Please fix the highlighted fields'); return; }

    window.showToast && window.showToast(`Thanks ${name.split(' ')[0]}, your message has been sent!`);
    form.reset();
  });
});
