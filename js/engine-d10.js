// Mythirion Rise — Motor de regras ADR-001 (D10 de poderes e habilidades)
// Sem IA: o motor resolve e narra com textos-modelo. Quando a IA chegar,
// ela entra em window.MR_NARRATOR.narratePowerUse(contexto) recebendo a
// categoria já determinada — nunca escolhe nem altera o resultado.
(function () {
  'use strict';

  var CATEGORIES = {
    critical_failure: { label: 'Falha crítica', probability: 0.10 },
    failure:          { label: 'Falha', probability: 0.40 },
    success_cost:     { label: 'Sucesso com custo', probability: 0.10 },
    success:          { label: 'Sucesso', probability: 0.30 },
    critical_success: { label: 'Sucesso crítico', probability: 0.10 }
  };

  function categoryForRoll(roll) {
    if (roll === 1) return 'critical_failure';
    if (roll >= 2 && roll <= 5) return 'failure';
    if (roll === 6) return 'success_cost';
    if (roll >= 7 && roll <= 9) return 'success';
    if (roll === 10) return 'critical_success';
    throw new Error('Rolagem D10 inválida: ' + roll);
  }

  // rng injetável para testes; padrão Math.random.
  function rollD10(rng) {
    var r = (rng || Math.random)();
    return Math.floor(r * 10) + 1;
  }

  var MAX_CRITICAL_FAILURES = 5;

  // Estado persistente do motor (salvo junto do save do jogo).
  function createState(saved) {
    saved = saved || {};
    return {
      criticalFailures: saved.criticalFailures || 0,
      dead: !!saved.dead,
      rollLog: saved.rollLog || []
    };
  }

  // Resolve uma utilização convencional de poder/habilidade.
  // Retorna o contexto completo que a IA narradora receberá no futuro.
  function usePower(state, request, rng) {
    if (state.dead) return { ok: false, reason: 'dead' };
    if (!request || !request.power) return { ok: false, reason: 'no_power' };
    if (request.authorized === false) return { ok: false, reason: 'not_authorized' };

    var roll = rollD10(rng);
    var category = categoryForRoll(roll);
    if (category === 'critical_failure') state.criticalFailures += 1;
    if (state.criticalFailures >= MAX_CRITICAL_FAILURES) state.dead = true;

    var context = {
      system: 'ADR-001-D10',
      character: request.character || 'Ino',
      power: request.power,
      chapter: request.chapter || null,
      scene: request.scene || null,
      roll: roll,
      category: category,
      categoryLabel: CATEGORIES[category].label,
      criticalFailures: state.criticalFailures,
      maxCriticalFailures: MAX_CRITICAL_FAILURES,
      dead: state.dead,
      at: new Date().toISOString()
    };
    state.rollLog.push(context);
    return { ok: true, context: context, narration: narrate(context) };
  }

  // Narração: IA quando existir; senão textos-modelo do motor.
  function narrate(context) {
    if (window.MR_NARRATOR && typeof window.MR_NARRATOR.narratePowerUse === 'function') {
      return window.MR_NARRATOR.narratePowerUse(context);
    }
    return fallbackNarration(context);
  }

  function fallbackNarration(c) {
    var p = c.power;
    switch (c.category) {
      case 'critical_failure':
        return c.dead
          ? 'O poder se voltou contra ' + c.character + ' pela última vez. Cinco falhas críticas — o corpo não aguentou o preço, e a jornada termina aqui.'
          : 'Algo deu muito errado. ' + p + ' escapou do controle de ' + c.character + ' e cobrou um preço grave. (' + c.criticalFailures + ' de ' + c.maxCriticalFailures + ' falhas críticas)';
      case 'failure':
        return c.character + ' tentou usar ' + p + ', mas nada respondeu. O momento passou.';
      case 'success_cost':
        return p + ' funcionou — mas cobrou seu preço de ' + c.character + ' no mesmo instante.';
      case 'success':
        return c.character + ' usou ' + p + ' e o poder respondeu como devia.';
      case 'critical_success':
        return p + ' respondeu além do esperado: por um instante, ' + c.character + ' viu o caminho inteiro antes de ele acontecer.';
      default:
        return '';
    }
  }

  window.MR_ENGINE = {
    CATEGORIES: CATEGORIES,
    MAX_CRITICAL_FAILURES: MAX_CRITICAL_FAILURES,
    categoryForRoll: categoryForRoll,
    rollD10: rollD10,
    createState: createState,
    usePower: usePower,
    narrate: narrate
  };
})();
