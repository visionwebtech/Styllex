const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const backToTop = document.querySelector('.back-to-top');
const yearNode = document.querySelector('[data-year]');
const bookingForm = document.querySelector('#booking-form');
const lightbox = document.querySelector('.lightbox');
const lightboxMedia = document.querySelector('.lightbox-media');
const lightboxTitle = document.querySelector('.lightbox-title');
const lightboxText = document.querySelector('.lightbox-text');

if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

window.addEventListener('scroll', () => {
  if (!backToTop) return;
  backToTop.classList.toggle('visible', window.scrollY > 420);
});

if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

document.querySelectorAll('[data-gallery]').forEach(card => {
  card.addEventListener('click', () => {
    if (!lightbox) return;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    lightboxMedia.style.backgroundImage = getComputedStyle(card.querySelector('.gallery-visual')).backgroundImage;
    lightboxTitle.textContent = card.dataset.title || 'Styllex Gallery';
    lightboxText.textContent = card.dataset.description || 'Premium beauty and grooming moments at Styllex.';
    document.body.style.overflow = 'hidden';
  });
});

if (lightbox) {
  lightbox.addEventListener('click', (event) => {
    if (event.target.hasAttribute('data-close-lightbox') || event.target === lightbox) {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && lightbox?.classList.contains('open')) {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
});

if (bookingForm) {
  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = bookingForm.querySelector('[name="name"]').value.trim();
    const phone = bookingForm.querySelector('[name="phone"]').value.trim();
    const service = bookingForm.querySelector('[name="service"]').value.trim();
    const date = bookingForm.querySelector('[name="date"]').value.trim();
    const notes = bookingForm.querySelector('[name="notes"]').value.trim();

    const message = `Hello Styllex, I would like to book an appointment.\n\nName: ${name}\nPhone: ${phone}\nService: ${service}\nPreferred Date: ${date || 'Flexible'}\nNotes: ${notes || 'N/A'}`;
    window.open(`https://wa.me/919546025569?text=${encodeURIComponent(message)}`, '_blank');
  });
}
