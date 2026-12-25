// Sign-up form: front-end only for now.
// To actually collect sign-ups, connect the form to a backend or a service
// (e.g. Formspree, Mailchimp, Shopify). Until then, nothing is stored.
document.querySelectorAll('#signup-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var msg = form.querySelector('.form-message');
        if (!form.checkValidity()) {
            msg.textContent = 'Please enter your name, a valid email and a password of at least 8 characters.';
            return;
        }
        msg.textContent = 'Sign-ups are opening soon. Follow @oviaas_official for updates.';
        form.reset();
    });
});
