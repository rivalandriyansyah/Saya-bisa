const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
const form = document.getElementById('registration-form');
const feedback = document.getElementById('form-feedback');
const yearSpan = document.getElementById('current-year');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
  });
}

if (form) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      feedback.textContent = 'Harap isi semua kolom sebelum mengirim pesan.';
      feedback.style.color = '#ffb3b3';
      return;
    }

    feedback.textContent = 'Terima kasih! Pesan Anda telah dikirim. Kami akan segera menghubungi Anda.';
    feedback.style.color = '#b8f0d7';
    form.reset();
  });
}

if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

const filterButtons = document.querySelectorAll('.inventory-filter');
const inventoryCards = document.querySelectorAll('.inventory-card');

const setInventoryFilter = filter => {
  filterButtons.forEach(button => {
    button.classList.toggle('active-filter', button.dataset.filter === filter);
  });

  inventoryCards.forEach(card => {
    const category = card.dataset.category;
    card.style.display = filter === 'all' || category === filter ? 'grid' : 'none';
  });
};

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    setInventoryFilter(button.dataset.filter);
  });
});

setInventoryFilter('all');

window.addEventListener('scroll', () => {
  const header = document.querySelector('.site-header');
  if (!header) return;
  header.classList.toggle('scrolled', window.scrollY > 20);
});
