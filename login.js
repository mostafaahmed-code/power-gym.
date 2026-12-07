// Power GYM - Login page only (needs script.js first)
(function () {
  var tabs = document.querySelectorAll('[data-tab]');
  var panes = document.querySelectorAll('.auth-pane');

  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      var name = t.getAttribute('data-tab');
      panes.forEach(function (p) { p.classList.toggle('on', p.getAttribute('data-pane') === name); });
      tabs.forEach(function (x) { x.classList.toggle('on', x === t); });
    });
  });

  function goHome(form, msg) {
    var email = form.querySelector('[name="email"]');
    try { localStorage.setItem('pgUser', email ? email.value.trim() : ''); } catch (e) {}
    PG.say(form, msg, true);
    setTimeout(function () { window.location.href = 'home.html'; }, 700);
  }

  PG.handlers.login = function (form) {
    if (!PG.fieldsOk(form)) { PG.say(form, 'Please fill in all required fields correctly.', false); return; }
    goHome(form, 'Welcome back! Taking you to the home page...');
  };

  PG.handlers.register = function (form) {
    var pw = form.querySelector('[name="password"]');
    if (pw && pw.value.length < 6) {
      pw.classList.add('pg-error');
      PG.say(form, 'Password must be at least 6 characters.', false);
      return;
    }
    if (!PG.fieldsOk(form)) { PG.say(form, 'Please fill in all required fields correctly.', false); return; }
    goHome(form, 'Account created! Taking you to the home page...');
  };
})();
