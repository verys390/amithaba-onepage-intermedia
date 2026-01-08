// =========================
// SCROLL SUAVE + CERRAR OFFCANVAS
// =========================
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const targetId = link.getAttribute('href');
    const target = document.querySelector(targetId);

    if (!target) return;

    e.preventDefault();

    // Scroll suave
    target.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });

    // Cerrar offcanvas si está abierto
    const offcanvasEl = link.closest('.offcanvas');
    if (offcanvasEl) {
      const offcanvas = bootstrap.Offcanvas.getInstance(offcanvasEl);
      if (offcanvas) offcanvas.hide();
    }
  });
});

// =========================
// FADE-IN AL SCROLL
// =========================
const sections = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.2 });

sections.forEach(section => observer.observe(section));
