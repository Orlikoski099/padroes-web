document.addEventListener('DOMContentLoaded', () => {
  const headerPlaceholder = document.getElementById('header-placeholder');

  if (!headerPlaceholder) {
    return;
  }

  fetch('/components/header/header.html')
    .then(response => response.text())
    .then(html => {
      headerPlaceholder.innerHTML = html;

      const currentPath = window.location.pathname;
      const menuLinks = headerPlaceholder.querySelectorAll('.menu a');

      menuLinks.forEach(link => {
        const linkPath = new URL(link.href).pathname;

        if (
          currentPath.endsWith(linkPath) ||
          (currentPath === '/' && linkPath.includes('home.html')) ||
          currentPath.includes(linkPath.replace(/^\//, ''))
        ) {
          link.classList.add('active');
        }
      });

      const menu = headerPlaceholder.querySelector('.menu');
      const menuToggle = headerPlaceholder.querySelector('.menu-toggle');

      if (!menu || !menuToggle) {
        return;
      }

      menu.setAttribute('aria-hidden', String(window.innerWidth <= 900));

      const closeMenu = () => {
        menu.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menu.setAttribute('aria-hidden', String(window.innerWidth <= 900));
      };

      const toggleMenu = () => {
        const isOpen = menu.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        menu.setAttribute('aria-hidden', String(!isOpen));
      };

      menuToggle.addEventListener('click', event => {
        event.stopPropagation();
        toggleMenu();
      });

      menuLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
      });

      document.addEventListener('click', event => {
        if (menu.classList.contains('open') && !headerPlaceholder.contains(event.target)) {
          closeMenu();
        }
      });

      window.addEventListener('resize', () => {
        closeMenu();
      });

      window.addEventListener('keyup', event => {
        if (event.key === 'Escape') {
          closeMenu();
        }
      });
    })
    .catch(error => console.error('Erro ao carregar o header:', error));
});
