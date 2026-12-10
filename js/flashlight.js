// Flashlight effect: a soft circle of light follows the pointer over a darkened page.
(function () {
  var root = document.documentElement;
  root.classList.remove('no-js');
  var target = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.45 };
  var pos = { x: target.x, y: target.y };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var running = false;

  function apply() {
    root.style.setProperty('--x', pos.x + 'px');
    root.style.setProperty('--y', pos.y + 'px');
  }

  function tick() {
    var dx = target.x - pos.x, dy = target.y - pos.y;
    pos.x += dx * 0.18;
    pos.y += dy * 0.18;
    apply();
    if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
      requestAnimationFrame(tick);
    } else {
      running = false;
    }
  }

  function moveTo(x, y) {
    target.x = x; target.y = y;
    if (reduceMotion) { pos.x = x; pos.y = y; apply(); return; }
    if (!running) { running = true; requestAnimationFrame(tick); }
  }

  window.addEventListener('pointermove', function (e) { moveTo(e.clientX, e.clientY); }, { passive: true });

  // Keyboard users: shine the light on whatever gets focus.
  document.addEventListener('focusin', function (e) {
    var r = e.target.getBoundingClientRect();
    moveTo(r.left + r.width / 2, r.top + r.height / 2);
  });

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  apply();
})();
