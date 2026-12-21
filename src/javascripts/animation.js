import checklistImage from '../images/checklist.jpg';

const checklistLinks = document.querySelectorAll('a[download="чек-лист.jpg"]');
for (const link of checklistLinks) {
    link.href = checklistImage;
}

// AI: Codex

for (const section of document.querySelectorAll('.O_Articles')) {
    const collection = section.querySelector('.C_HabitCards');
    const filters = section.querySelectorAll('.C_FilterBar .A_FilterItem');
    const cards = Array.from(collection.querySelectorAll(':scope > .O_CardArticle'));
    const threads = collection.querySelectorAll(':scope > .threads');
    const emptyMessage = collection.querySelector('.empty-message');

    function setOpen(card, isOpen) {
        const toggle = card.querySelector('.card__toggle');
        if (toggle) {
            card.classList.toggle('is-open', isOpen);
            toggle.setAttribute('aria-expanded', String(isOpen));
        }
    }

    for (const filter of filters) {
        filter.addEventListener('click', () => {
            const showAll = filter.value === 'все';
            let visibleCount = 0;

            for (const item of filters) {
                const selected = item === filter;
                item.classList.toggle('is-selected', selected);
                item.setAttribute('aria-pressed', String(selected));
            }

            collection.classList.toggle('is-filtered', !showAll);

            for (const card of cards) {
                const category = card.querySelector('.chips .A_Chip').textContent.trim();
                const visible = showAll || category === filter.value;
                card.hidden = !visible;
                setOpen(card, visible && !showAll);
                if (visible) visibleCount++;
            }

            for (const thread of threads) {
                thread.hidden = !showAll;
            }

            emptyMessage.hidden = visibleCount > 0;
        });
    }

    collection.addEventListener('click', (event) => {
        const clickedCard = event.target.closest('.O_CardArticle');

        if (collection.classList.contains('is-filtered') || !clickedCard?.querySelector('.card__toggle') || event.target.closest('.card__actions')) {
            return;
        }

        const shouldOpen = !clickedCard.classList.contains('is-open');

        for (const card of cards) {
            const isOpen = card === clickedCard && shouldOpen;
            setOpen(card, isOpen);
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
  const logo = document.querySelector('.Q_HeroLogo');
  const cards = [...document.querySelectorAll('.M_CardNote')];
  if (!cards.length) return;

  const start = () => cards.forEach(c => c.classList.add('is-visible'));

  if (logo) {
    logo.addEventListener('animationend', start, { once: true });
    setTimeout(start, 2000); 
  } else {
    start();
  }
});



