// script.js — Formspree direct submit
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      });

      if (res.ok) {
        alert('Thanks! Your message was sent. We’ll reply shortly.');
        form.reset();
      } else {
        alert('Something went wrong sending the form. Please email paulspopinpupservices@gmail.com.');
      }
    } catch {
      alert('Network error. Please email paulspopinpupservices@gmail.com.');
    }
  });
});
