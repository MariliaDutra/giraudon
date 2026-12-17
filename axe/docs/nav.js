// ============================================================
// Axé Design System — Navegação com active state dinâmico
// ============================================================

(function () {
  const links = document.querySelectorAll('.ds-sidebar nav a');
  const sections = document.querySelectorAll('.ds-section');

  // Atualiza o link ativo com base na seção visível
  function updateActive() {
    let current = '';

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 80;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    links.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  // Scroll suave ao clicar
  links.forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  window.addEventListener('scroll', updateActive, { passive: true });
  updateActive();
})();
