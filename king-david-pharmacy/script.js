// 1. Saved theme (light/dark) remembered with localStorage
const themeBtn = document.getElementById('theme-toggle');
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  themeBtn.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
}
let savedTheme = 'light';
try { savedTheme = localStorage.getItem('kdp-theme') || 'light'; } catch (e) {}
applyTheme(savedTheme);
themeBtn.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try { localStorage.setItem('kdp-theme', next); } catch (e) {}
});

// 2. Mobile menu toggle
const menuBtn = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
menuBtn.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});

// 3. Open / closed status (home page)
const statusEl = document.getElementById('open-status');
if (statusEl) {
  const hours = { 0: [12, 16], 1: [8, 20], 2: [8, 20], 3: [8, 20], 4: [8, 20], 5: [8, 20], 6: [8, 18] };
  const now = new Date();
  const [start, end] = hours[now.getDay()];
  const hour = now.getHours() + now.getMinutes() / 60;
  const isOpen = hour >= start && hour < end;
  statusEl.textContent = isOpen ? 'We are open now' : 'We are closed right now';
  statusEl.classList.add(isOpen ? 'open' : 'closed');
}

// 4. Search + category filter (services page)
const searchInput = document.getElementById('search');
const categorySelect = document.getElementById('category');
if (searchInput && categorySelect) {
  const cards = document.querySelectorAll('.service');
  const count = document.getElementById('result-count');
  const none = document.getElementById('no-results');
  function filterServices() {
    const term = searchInput.value.trim().toLowerCase();
    const cat = categorySelect.value;
    let shown = 0;
    cards.forEach(card => {
      const matchText = card.textContent.toLowerCase().includes(term);
      const matchCat = cat === 'all' || card.dataset.category === cat;
      const visible = matchText && matchCat;
      card.classList.toggle('hidden', !visible);
      if (visible) shown++;
    });
    count.textContent = `Showing ${shown} of ${cards.length} services`;
    none.classList.toggle('hidden', shown !== 0);
  }
  searchInput.addEventListener('input', filterServices);
  categorySelect.addEventListener('change', filterServices);
  filterServices();
}

// 5. Contact form validation
const form = document.getElementById('contact-form');
if (form) {
  const rules = {
    name: v => v.trim().length >= 2 || 'Enter your full name.',
    phone: v => /^[0-9+\s]{9,15}$/.test(v.trim()) || 'Enter a valid phone number, for example 020 000 0000.',
    reason: v => v !== '' || 'Choose a reason for contacting us.',
    message: v => v.trim().length >= 10 || 'Write at least 10 characters.'
  };
  const success = document.getElementById('success');
  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    Object.keys(rules).forEach(id => {
      const field = document.getElementById(id);
      const result = rules[id](field.value);
      const errorEl = document.getElementById(id + '-error');
      if (result !== true) {
        errorEl.textContent = result;
        field.setAttribute('aria-invalid', 'true');
        ok = false;
      } else {
        errorEl.textContent = '';
        field.removeAttribute('aria-invalid');
      }
    });
    success.classList.toggle('hidden', !ok);
    if (ok) form.reset();
  });
}
