(() => {
  const home = document.getElementById('home-view');
  const yoga = document.getElementById('yoga-view');
  const travel = document.getElementById('travel-view');
  const sync = () => {
    const view = location.hash === '#yoga' ? 'yoga' : location.hash === '#travel' ? 'travel' : 'home';
    home.hidden = view !== 'home';
    yoga.hidden = view !== 'yoga';
    travel.hidden = view !== 'travel';
    const activeView = view === 'yoga' ? yoga : view === 'travel' ? travel : home;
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
