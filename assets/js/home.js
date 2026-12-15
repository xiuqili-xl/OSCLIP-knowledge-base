(() => {
  const cards = document.querySelectorAll('.resource-card');
  cards.forEach((card) => {
    const title = card.querySelector('.resource-card-title span');
    const description = card.querySelector('.resource-card-description');
    const domains = card.querySelector('.resource-card-domains');
    const toggle = card.querySelector('.resource-card-toggle');
    card.classList.add('is-collapsed');

    function updateToggle() {
      if (!card.hidden && card.classList.contains('is-collapsed')) {
        toggle.hidden = ![title, description, domains].some(
          (element) => element.scrollHeight > element.clientHeight
        );
      }
    }

    toggle.addEventListener('click', () => {
      const collapsed = card.classList.toggle('is-collapsed');
      toggle.setAttribute('aria-expanded', String(!collapsed));
      toggle.textContent = collapsed ? 'More' : 'Less';
      updateToggle();
    });

    updateToggle();
    if (window.ResizeObserver) new ResizeObserver(updateToggle).observe(card);
    domains.addEventListener('focusin', event => {
      if (event.target.offsetTop > domains.offsetTop + domains.clientHeight && card.classList.contains('is-collapsed')) toggle.click();
    });
  });

  const filters = document.querySelector('.resource-filters');
  const search = filters.querySelector('input');
  const domain = filters.querySelector('select');
  const count = document.querySelector('.resource-home-count');
  const empty = document.querySelector('.resource-empty');
  const url = new URL(window.location.href);

  function normalize(text) {
    return text.toLowerCase().replace(/[#_-]+/g, ' ').trim();
  }

  const resources = Array.from(cards, card => ({
    card,
    text: normalize(JSON.parse(card.dataset.search)),
    domains: Array.from(card.querySelectorAll('[data-domain]'), tag => tag.dataset.domain)
  }));

  let timer;
  function applyFilters() {
    clearTimeout(timer);
    const terms = normalize(search.value).split(/\s+/).filter(Boolean);
    let visible = 0;
    for (const {card, text, domains} of resources) {
      const match = (!domain.value || domains.includes(domain.value))
        && terms.every(term => text.includes(term));
      if (card.hidden !== !match) card.hidden = !match;
      if (match) visible++;
    }

    count.querySelector('strong').textContent = visible;
    count.querySelector('span').textContent = visible === 1 ? 'Resource' : 'Resources';
    empty.hidden = visible !== 0;

    const next = new URL(window.location.href);
    for (const [key, value] of [['q', search.value.trim()], ['domain', domain.value]]) {
      if (value) next.searchParams.set(key, value);
      else next.searchParams.delete(key);
    }
    if (next.href !== window.location.href) history.replaceState(history.state, '', next);
  }

  search.value = url.searchParams.get('q') || '';
  domain.value = url.searchParams.get('domain') || '';
  if (domain.selectedIndex < 0) domain.value = '';
  search.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(applyFilters, 100);
  });
  domain.addEventListener('change', applyFilters);
  document.querySelector('.resource-cards').addEventListener('click', event => {
    const tag = event.target.closest('[data-domain]');
    if (!tag || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    domain.value = tag.dataset.domain;
    applyFilters();
  });
  empty.querySelector('button').addEventListener('click', () => {
    search.value = domain.value = '';
    applyFilters();
    search.focus();
  });

  filters.hidden = false;
  applyFilters();
})();
