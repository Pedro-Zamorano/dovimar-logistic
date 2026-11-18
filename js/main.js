/**
 * DOVIMAR LOGISTICS · Funcionalidades esenciales
 * ---------------------------------------------------------------------------
 * 1. Cabecera: añade sombra y se compacta al hacer scroll.
 * 2. Menú móvil: se cierra automáticamente al elegir una sección.
 * 3. Navegación: resalta el enlace de la sección visible en pantalla.
 * 4. Pie de página: muestra el año en curso.
 *
 * El desplazamiento suave se resuelve con CSS (scroll-behavior y
 * scroll-padding-top en css/styles.css), por lo que no requiere JavaScript.
 */
(() => {
  'use strict';

  const header = document.getElementById('siteHeader');
  const menu = document.getElementById('mainMenu');
  const navLinks = Array.from(document.querySelectorAll('#mainMenu .nav-link'));

  /* 1. Cabecera con sombra al hacer scroll ---------------------------------- */
  const updateHeader = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 10);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  /* 2. Cierre del menú móvil al seleccionar un enlace ----------------------- */
  menu.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    const menuIsOpen = menu.classList.contains('show');

    if (link && menuIsOpen && window.bootstrap) {
      window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });

  /* 3. Enlace activo según la sección visible -------------------------------
   * Una sección se considera "activa" cuando cruza una franja horizontal
   * ubicada cerca del centro de la pantalla. */
  const setActiveLink = (sectionId) => {
    navLinks.forEach((link) => {
      const isActive = link.getAttribute('href') === `#${sectionId}`;
      link.classList.toggle('active', isActive);

      if (isActive) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveLink(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );

    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section));
  }

  /* 4. Año actual en el pie de página --------------------------------------- */
  const yearElement = document.getElementById('currentYear');
  if (yearElement) yearElement.textContent = String(new Date().getFullYear());
})();
