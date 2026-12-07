// Power GYM - shared JavaScript (loaded by every page)

// ---- login guard ----
(function () {
  var page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  var open = ['index.html', 'login.html', 'join.html', 'contact.html'];
  if (open.indexOf(page) !== -1) return;
  var u = localStorage.getItem('pgUser');
  if (!u) { location.replace('login.html'); return; }
  if (page === 'admin.html' && u !== 'admin@powergym.com') location.replace('home.html');
})();

var PG = window.PG || {};
window.PG = PG;
PG.handlers = {};

PG.fieldsOk = function (form) {
  var ok = true;
  form.querySelectorAll('[required]').forEach(function (f) {
    if (f.value.trim() === '' || !f.checkValidity()) { f.classList.add('pg-error'); ok = false; }
    else f.classList.remove('pg-error');
  });
  return ok;
};

PG.say = function (form, text, ok) {
  var m = form.querySelector('.pg-form-msg');
  if (!m) return;
  m.textContent = text;
  m.className = 'pg-form-msg ' + (ok ? 'pg-success' : 'pg-fail');
};

PG.check = function (form, okText) {
  if (!form) return;
  if (PG.fieldsOk(form)) { PG.say(form, okText, true); form.reset(); }
  else PG.say(form, 'Please fill in all required fields correctly.', false);
};

PG.handle = function (form, kind) {
  if (PG.handlers[kind]) PG.handlers[kind](form);
};

(function () {
  // mobile menu
  var nav = document.getElementById('mainNav');
  var menuBtn = document.getElementById('menuBtn');
  if (menuBtn && nav) menuBtn.addEventListener('click', function () { nav.classList.toggle('pg-open'); });

  // logout
  document.addEventListener('click', function (e) {
    var out = e.target.closest('#pgLogout');
    if (out) {
      e.preventDefault();
      localStorage.removeItem('pgUser');
      location.href = 'login.html';
      return;
    }

    // buttons: data-auth="login|register" or data-submit
    var a = e.target.closest('[data-auth]');
    if (a) { PG.handle(a.closest('form'), a.getAttribute('data-auth')); return; }
    var s = e.target.closest('[data-submit]');
    if (s) PG.handle(s.closest('form'), 'plain');
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' || e.target.tagName !== 'INPUT') return;
    e.preventDefault();
    var form = e.target.closest('form'); if (!form) return;
    var a = form.querySelector('[data-auth]');
    PG.handle(form, a ? a.getAttribute('data-auth') : 'plain');
  });

  // open a section inside the page (like departments.html#yoga)
  var id = window.location.hash.replace('#', '');
  var target = id ? document.getElementById(id) : null;
  if (target) target.scrollIntoView();
})();
