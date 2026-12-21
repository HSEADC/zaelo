// AI: Codex

for (const collection of document.querySelectorAll('.C_HabitCards')) {
    const cards = Array.from(collection.querySelectorAll(':scope > .O_CardArticle:has(.card__toggle)'));

    collection.addEventListener('click', (event) => {
        const clickedCard = event.target.closest('.O_CardArticle');

        if (!cards.includes(clickedCard) || event.target.closest('.card__actions')) {
            return;
        }

        const shouldOpen = !clickedCard.classList.contains('is-open');

        for (const card of cards) {
            const isOpen = card === clickedCard && shouldOpen;
            card.classList.toggle('is-open', isOpen);
            card.querySelector('.card__toggle').setAttribute('aria-expanded', String(isOpen));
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



