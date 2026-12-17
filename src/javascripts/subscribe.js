const form = document.querySelector('.M_SubscribeForm');

if (form) {
    const button = form.querySelector('button[type="submit"]');
    const message = form.querySelector('.message');

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        if (button.disabled) {
            return;
        }

        button.disabled = true;
        form.classList.remove('is-success', 'is-error');
        form.classList.add('is-submitting');
        message.textContent = '';

        const response = await fetch(form.action, {
            method: form.method,
            body: new FormData(form),
            headers: { Accept: 'application/json' },
        }).catch(() => null);

        const success = response?.ok === true;
        if (success) {
            form.reset();
        }

        form.classList.remove('is-submitting');
        form.classList.add(success ? 'is-success' : 'is-error');
        message.textContent = success ? 'спасибо, ты в списке!' : 'не получилось подписаться. попробуй чуть позже.';
        button.disabled = false;
    });
}
