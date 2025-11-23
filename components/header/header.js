document.addEventListener('DOMContentLoaded', () => {
  const headerPlaceholder = document.getElementById('header-placeholder');

  if (!headerPlaceholder) {
    return;
  }

  fetch('/components/header/header.html')
    .then(response => response.text())
    .then(html => {
      headerPlaceholder.innerHTML = html;

      // Marca a pagina ativa no menu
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

      // Controle do menu mobile
      const menu = headerPlaceholder.querySelector('.menu');
      const menuToggle = headerPlaceholder.querySelector('.menu-toggle');

      if (!menu || !menuToggle) {
        return;
      }

      const closeMenu = () => {
        menu.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      };

      const toggleMenu = () => {
        const isOpen = menu.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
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
        if (window.innerWidth > 900) {
          closeMenu();
        }
      });

      window.addEventListener('keyup', event => {
        if (event.key === 'Escape') {
          closeMenu();
        }
      });
    })
    .catch(error => console.error('Erro ao carregar o header:', error));
});
