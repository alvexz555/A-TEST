// Mythirion Rise — Dado visual animado (D4, D10, D100)
// Mostra o dado girando e revela o resultado já determinado pelo motor.
(function () {
  'use strict';
  var overlay = null;

  function ensureOverlay() {
    if (overlay) return overlay;
    overlay = document.createElement('div');
    overlay.id = 'dice-overlay';
    overlay.innerHTML =
      '<div class="dice-stage">' +
      '<div class="dice-label" id="dice-label">D10</div>' +
      '<div class="dice-cube" id="dice-cube"><span id="dice-face">?</span></div>' +
      '<div class="dice-result" id="dice-result"></div>' +
      '</div>';
    document.body.appendChild(overlay);
    return overlay;
  }

  // sides: 4, 10 ou 100. result: número final do motor. label: texto da categoria.
  // Retorna Promise que resolve quando a animação termina.
  function roll(sides, result, label) {
    ensureOverlay();
    var cube = overlay.querySelector('#dice-cube');
    var face = overlay.querySelector('#dice-face');
    var lab = overlay.querySelector('#dice-label');
    var res = overlay.querySelector('#dice-result');
    lab.textContent = 'D' + sides;
    res.textContent = '';
    overlay.classList.add('open');
    cube.className = 'dice-cube rolling sides-' + sides;

    return new Promise(function (resolve) {
      var start = Date.now();
      var duration = 1600;
      var tick = setInterval(function () {
        var elapsed = Date.now() - start;
        face.textContent = Math.floor(Math.random() * sides) + 1;
        if (elapsed >= duration) {
          clearInterval(tick);
          face.textContent = result;
          cube.className = 'dice-cube landed sides-' + sides;
          res.textContent = label || '';
          setTimeout(function () {
            overlay.classList.remove('open');
            resolve(result);
          }, 1400);
        }
      }, 70);
    });
  }

  window.MR_DICE = { roll: roll };
})();
