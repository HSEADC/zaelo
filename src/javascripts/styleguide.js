const navigation = document.querySelector('.guide-nav');
const hero = document.querySelector('.guide-hero-area');
const footer = document.querySelector('.O_Footer');
let initialOffset;
const filters = navigation.querySelectorAll('.A_FilterItem');
const selectors = Array.from(filters, filter => filter.hash);
const sections = document.querySelectorAll(selectors.join(', '));

function updateNavigationPosition() {
    const styles = getComputedStyle(navigation);
    const fixedOffset = parseFloat(getComputedStyle(document.querySelector('.O_Header')).top);

    if (!Number.isFinite(initialOffset)) {
        initialOffset = parseFloat(styles.bottom);
    }

    if (!Number.isFinite(initialOffset) || !Number.isFinite(fixedOffset)) {
        return;
    }

    const naturalBottom = hero.getBoundingClientRect().bottom - initialOffset;
    const naturalOffset = window.innerHeight - naturalBottom;
    const isFixed = window.scrollY > 0 && naturalOffset >= fixedOffset;

    navigation.classList.toggle('is-fixed', isFixed);

    if (isFixed) {
        // На высоких экранах меню плавно доходит до нижнего отступа при прокрутке.
        const initialViewportOffset = naturalOffset - window.scrollY;
        const footerOffset = window.innerHeight - footer.getBoundingClientRect().top + fixedOffset;
        navigation.style.bottom = `${Math.max(fixedOffset, initialViewportOffset - window.scrollY, footerOffset)}px`;
    } else {
        navigation.style.removeProperty('bottom');
    }
}

function updateActiveFilter() {
    let activeSection = null;

    for (const section of sections) {
        const offset = parseFloat(getComputedStyle(section).scrollMarginTop);
        if (section.getBoundingClientRect().top <= offset + 1) {
            activeSection = section;
        }
    }

    for (const filter of filters) {
        const isActive = activeSection !== null && filter.hash === '#' + activeSection.id;
        filter.classList.toggle('is-selected', isActive);

        if (isActive) {
            filter.setAttribute('aria-current', 'location');
        } else {
            filter.removeAttribute('aria-current');
        }
    }
}

function updateNavigation() {
    updateNavigationPosition();
    updateActiveFilter();
}

window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
window.addEventListener('load', updateNavigation);
updateNavigation();
