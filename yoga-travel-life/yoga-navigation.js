(() => {
  const home = document.getElementById('home-view');
  const yoga = document.getElementById('yoga-view');
  const travel = document.getElementById('travel-view');
  const header = document.querySelector('.header');
  const menuToggle = document.querySelector('.menu-toggle');
  const primaryNav = document.getElementById('primary-navigation');
  const closeMenu = () => {
    header.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Открыть меню');
  };
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    header.classList.toggle('menu-open', !isOpen);
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Открыть меню' : 'Закрыть меню');
  });
  primaryNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuToggle.focus();
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 650) closeMenu();
  });
  const sync = () => {
    const view = location.hash === '#yoga' ? 'yoga' : location.hash === '#travel' ? 'travel' : 'home';
    home.hidden = view !== 'home';
    yoga.hidden = view !== 'yoga';
    travel.hidden = view !== 'travel';
    const activeView = view === 'yoga' ? yoga : view === 'travel' ? travel : home;
    closeMenu();
    activeView.classList.remove('view-enter');
    window.requestAnimationFrame(() => activeView.classList.add('view-enter'));
    document.querySelectorAll('.nav a, .footer-nav a').forEach(link => {
      const current = link.getAttribute('href') === (view === 'home' ? '#top' : `#${view}`);
      link.classList.toggle('active', current);
      if (current) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    document.title = view === 'yoga' ? 'Йога — Yoga Travel Life' : view === 'travel' ? 'Путешествия — Yoga Travel Life' : 'Yoga Travel Life — практикуй, путешествуй, живи';
    if (view !== 'home') window.scrollTo(0, 0);
  };
  window.addEventListener('hashchange', sync);
  sync();
})();
