const filters = Array.from(document.querySelectorAll('.A_FilterItem[data-filter]'));
const cards = Array.from(document.querySelectorAll('[data-category]'));

filters.forEach((filter) => {
  filter.addEventListener('click', () => {
    const category = filter.dataset.filter;

    filters.forEach((item) => {
      const active = item === filter;
      item.classList.toggle('is-selected', active);
      item.setAttribute('aria-pressed', String(active));
    });

    cards.forEach((card) => {
      card.hidden = category !== 'all' && card.dataset.category !== category;
    });
  });
});
