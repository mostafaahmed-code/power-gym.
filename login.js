// Power GYM - Login page only (needs script.js first)
(function () {
  // login / create account tabs
  var tabs = document.querySelectorAll('[data-tab]');
  var panes = document.querySelectorAll('.auth-pane');
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      var name = t.getAttribute('data-tab');
      panes.forEach(function (p) { p.classList.toggle('on', p.getAttribute('data-pane') === name); });
      tabs.forEach(function (x) { x.classList.toggle('on', x === t); });
    });
  });

  PG.handlers.login = function (form) {
    PG.check(form, 'Login form is OK (demo only, nothing is saved).');
  };
  PG.handlers.register = function (form) {
    var pw = form.querySelector('[name="password"]');
    if (pw && pw.value.length < 6) {
      pw.classList.add('pg-error');
      PG.say(form, 'Password must be at least 6 characters.', false);
      return;
    }
    PG.check(form, 'Account form is OK (demo only, nothing is saved).');
  };
})();
