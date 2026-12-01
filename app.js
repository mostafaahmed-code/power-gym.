// ===== Power GYM site script =====
// Shared by every page. No database, no login: the site is plain static pages.
(function () {
    var root = document.querySelector('.pg-root');
    var nav = document.getElementById('mainNav');

    // ---------- Form helpers ----------
    // check the required fields of a form; returns true when all are filled
    function fieldsOk(form) {
        var ok = true;
        form.querySelectorAll('[required]').forEach(function (field) {
            if (field.value.trim() === '' || !field.checkValidity()) {
                field.classList.add('pg-error');
                ok = false;
            } else {
                field.classList.remove('pg-error');
            }
        });
        return ok;
    }
    function showMessage(form, text, ok) {
        var msg = form.querySelector('.pg-form-msg');
        msg.textContent = text;
        msg.className = 'pg-form-msg ' + (ok ? 'pg-success' : 'pg-fail');
    }

    // ---------- Contact and Join forms ----------
    // The buttons are type="button" and we check on click or Enter,
    // because the forms never really send anywhere in this demo.
    function checkForm(form) {
        if (!form) return;
        if (fieldsOk(form)) {
            showMessage(form, 'Thank you! Your form was sent successfully.', true);
            form.reset();
        } else {
            showMessage(form, 'Please fill in all required fields correctly.', false);
        }
    }

    // ---------- Clicks ----------
    function onClick(event) {
        var el = event.target;
        // mobile menu button: show or hide the navigation
        if (el.closest('#menuBtn')) { nav.classList.toggle('pg-open'); return; }
        // buttons of the forms (Contact, Join)
        var sendBtn = el.closest('[data-submit]');
        if (sendBtn) checkForm(sendBtn.closest('form'));
    }

    // pressing Enter inside a text field acts like clicking the form's button
    function onKey(event) {
        var el = event.target;
        if (event.key === 'Enter' && el.tagName === 'INPUT') {
            event.preventDefault();
            checkForm(el.closest('form'));
        }
    }

    root.addEventListener('click', onClick);
    root.addEventListener('keydown', onKey);

    // open a section inside the page (like departments.html#yoga)
    var id = window.location.hash.replace('#', '');
    var target = id ? document.getElementById(id) : null;
    if (target) target.scrollIntoView();
})();