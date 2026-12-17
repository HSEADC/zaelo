const habitFilters = [...document.querySelectorAll('[data-filter]')];
const habitCards = [...document.querySelectorAll('[data-topic]')];
const emptyHabits = document.querySelector('.A_HabitEmpty');

for (const filter of habitFilters) {
    filter.addEventListener('click', () => {
        for (const button of habitFilters) {
            button.setAttribute('aria-pressed', String(button === filter));
        }

        const topic = filter.dataset.filter;
        for (const card of habitCards) {
            card.hidden = topic !== 'all' && card.dataset.topic !== topic;
        }
        emptyHabits.hidden = habitCards.some(card => !card.hidden);
    });
}

for (const reminder of document.querySelectorAll('[data-reminder]')) {
    reminder.addEventListener('click', () => {
        const isSelected = reminder.getAttribute('aria-pressed') === 'true';
        reminder.setAttribute('aria-pressed', String(!isSelected));
        reminder.querySelector('span').textContent = isSelected ? 'напомнить' : 'напомню';
    });
}

const subscribeForm = document.querySelector('.C_SubscribeForm');

if (subscribeForm) {
    const email = subscribeForm.querySelector('.A_InputEmail');
    const submit = subscribeForm.querySelector('button');
    const message = subscribeForm.querySelector('.A_SubscribeMessage');

    function setFormState(state, text = '') {
        const pending = state === 'submitting';
        subscribeForm.dataset.state = state;
        subscribeForm.setAttribute('aria-busy', String(pending));
        email.readOnly = pending;
        submit.disabled = pending;
        submit.textContent = pending ? '…' : state === 'success' ? '✓' : 'жду';
        submit.setAttribute('aria-label', state === 'success' ? 'Подписка оформлена' : 'Подписаться');
        message.textContent = text;
    }

    email.addEventListener('invalid', () => {
        email.setAttribute('aria-invalid', 'true');
        setFormState('error', 'кажется, в адресе опечатка');
    });

    email.addEventListener('input', () => {
        email.removeAttribute('aria-invalid');
        setFormState('default');
    });

    subscribeForm.addEventListener('submit', async event => {
        event.preventDefault();
        if (subscribeForm.dataset.state === 'submitting' || subscribeForm.dataset.state === 'success') return;

        const formData = new FormData(subscribeForm);
        setFormState('submitting');
        try {
            const response = await fetch(subscribeForm.action, {
                method: subscribeForm.method,
                headers: { Accept: 'application/json' },
                body: formData,
            });

            if (response.ok) {
                setFormState('success', 'готово, проверь почту');
            } else {
                setFormState('error', 'не получилось подписаться, попробуй ещё раз');
            }
        } catch {
            setFormState('error', 'не получилось подписаться, попробуй ещё раз');
        }
    });
}
