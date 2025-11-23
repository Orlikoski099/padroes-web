document.addEventListener('DOMContentLoaded', () => {
  const headerPlaceholder = document.getElementById('header-placeholder');

  if (headerPlaceholder) {
    fetch('/components/header/header.html')
      .then(response => response.text())
      .then(html => {
        headerPlaceholder.innerHTML = html;

        // Marca a página ativa no menu
        const currentPath = window.location.pathname;
        const menuLinks = headerPlaceholder.querySelectorAll('.menu a');

        menuLinks.forEach(link => {
          const linkPath = new URL(link.href).pathname;

          // Compara os caminhos normalizados
          if (currentPath.endsWith(linkPath) ||
              (currentPath === '/' && linkPath.includes('home.html')) ||
              currentPath.includes(linkPath.replace(/^\//, ''))) {
            link.classList.add('active');
          }
        });
      })
      .catch(error => console.error('Erro ao carregar o header:', error));
  }
});
