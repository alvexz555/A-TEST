// Mythirion Rise — Motor de regras ADR-002 (D100 de ações livres + D4)
// Sem IA: o motor resolve e narra com textos-modelo. Quando a IA chegar,
// ela entra em window.MR_NARRATOR.narrateFreeAction(contexto) recebendo a
// categoria já determinada — nunca escolhe nem altera o resultado.
// Independente do ADR-001: D100 nunca alimenta o contador de falhas críticas.
(function () {
  'use strict';

  var TABLE = [
    [1, 25, 'common_success', 'Sucesso comum'],
    [26, 50, 'common_failure', 'Falha comum'],
    [51, 55, 'past_throw', 'Lançamento ao passado por Lupyter'],
    [56, 60, 'future_throw', 'Lançamento ao futuro por Lupyter'],
    [61, 70, 'nonlethal_conflict', 'Conflito não mortal'],
    [71, 80, 'lethal_conflict', 'Conflito mortal'],
    [81, 90, 'extraordinary_success', 'Sucesso extraordinário'],
    [91, 91, 'instant_death', 'Morte instantânea'],
    [92, 93, 'positive_achievement', 'Conquista positiva'],
    [94, 95, 'negative_achievement', 'Conquista negativa e engraçada'],
    [96, 100, 'rescue_intervention', 'Intervenção de salvamento']
  ];

  function categoryForRoll(roll) {
    for (var i = 0; i < TABLE.length; i++) {
      if (roll >= TABLE[i][0] && roll <= TABLE[i][1]) {
        return { id: TABLE[i][2], label: TABLE[i][3] };
      }
    }
    throw new Error('Rolagem D100 inválida: ' + roll);
  }

  function rollD100(rng) { return Math.floor((rng || Math.random)() * 100) + 1; }
  function rollD4(rng) { return Math.floor((rng || Math.random)() * 4) + 1; }

  var ACHIEVEMENTS = {
    positive_achievement: { name: 'O universo aprovou', description: 'Uma ação livre rendeu uma conquista positiva.' },
    negative_achievement: { name: 'Vergonha histórica', description: 'Uma ação livre rendeu uma conquista negativa e engraçada.' }
  };

  function createState(saved) {
    saved = saved || {};
    return {
      dead: !!saved.dead,
      achievements: saved.achievements || [],
      rollLog: saved.rollLog || []
    };
  }

  // Resolve uma ação livre. request: {character, action, chapter, scene, power}
  // power (opcional): poder da oportunidade extraordinária resolvida no D4.
  function freeAction(state, request, rng) {
    if (state.dead) return { ok: false, reason: 'dead' };
    if (!request || !request.action) return { ok: false, reason: 'no_action' };

    var roll = rollD100(rng);
    var cat = categoryForRoll(roll);
    var context = {
      system: 'ADR-002-D100',
      character: request.character || 'Ino',
      action: request.action,
      chapter: request.chapter || null,
      scene: request.scene || null,
      roll: roll,
      category: cat.id,
      categoryLabel: cat.label,
      dead: false,
      achievement: null,
      extraordinaryPower: null,
      at: new Date().toISOString()
    };

    if (cat.id === 'instant_death') {
      state.dead = true;
      context.dead = true;
    }
    if (ACHIEVEMENTS[cat.id]) {
      var ach = { id: cat.id, name: ACHIEVEMENTS[cat.id].name,
                  description: ACHIEVEMENTS[cat.id].description, at: context.at };
      state.achievements.push(ach);
      context.achievement = ach;
    }
    if (cat.id === 'extraordinary_success' && request.power) {
      var d4 = rollD4(rng);
      context.extraordinaryPower = {
        system: 'ADR-002-D4', power: request.power, roll: d4,
        success: d4 >= 3
      };
    }
    state.rollLog.push(context);
    return { ok: true, context: context, narration: narrate(context) };
  }

  function narrate(context) {
    if (window.MR_NARRATOR && typeof window.MR_NARRATOR.narrateFreeAction === 'function') {
      return window.MR_NARRATOR.narrateFreeAction(context);
    }
    return fallbackNarration(context);
  }

  function fallbackNarration(c) {
    var a = '"' + c.action + '"';
    switch (c.category) {
      case 'common_success':
        return c.character + ' tentou: ' + a + '. E conseguiu, do jeito que dava pra conseguir.';
      case 'common_failure':
        return c.character + ' tentou: ' + a + '. Não deu. A história seguiu sem esperar.';
      case 'past_throw':
        return 'Lupyter percebeu a interferência. Antes de concluir ' + a + ', ' + c.character + ' foi lançado a um acontecimento do passado — e agora precisa decidir o que fazer nele.';
      case 'future_throw':
        return 'Lupyter puniu a tentativa de alterar a história: ' + c.character + ' foi lançado a um futuro possível, onde uma decisão o espera.';
      case 'nonlethal_conflict':
        return 'A tentativa ' + a + ' provocou um conflito. Nada ali pode matar ' + c.character + ' — mas pode custar caro.';
      case 'lethal_conflict':
        return 'A tentativa ' + a + ' abriu um conflito mortal. Daqui em diante, cada decisão de ' + c.character + ' pesa de verdade.';
      case 'extraordinary_success': {
        var base = 'Funcionou além do esperado: ' + a + ' saiu melhor do que ' + c.character + ' imaginava.';
        if (c.extraordinaryPower) {
          base += c.extraordinaryPower.success
            ? ' E a oportunidade extraordinária de usar ' + c.extraordinaryPower.power + ' também deu certo (D4: ' + c.extraordinaryPower.roll + ').'
            : ' Mas a oportunidade extraordinária de usar ' + c.extraordinaryPower.power + ' falhou (D4: ' + c.extraordinaryPower.roll + ').';
        }
        return base;
      }
      case 'instant_death':
        return 'Ninguém viu de onde veio. No meio da tentativa ' + a + ', a jornada de ' + c.character + ' terminou de uma vez.';
      case 'positive_achievement':
        return 'A tentativa ' + a + ' rendeu uma conquista: ' + c.achievement.name + '.';
      case 'negative_achievement':
        return 'A tentativa ' + a + ' rendeu uma conquista que ninguém queria: ' + c.achievement.name + '.';
      case 'rescue_intervention':
        return 'Antes que ' + c.character + ' conseguisse tentar ' + a + ', alguém interveio — e o salvou da própria ideia.';
      default:
        return '';
    }
  }

  window.MR_ENGINE_D100 = {
    TABLE: TABLE,
    categoryForRoll: categoryForRoll,
    rollD100: rollD100,
    rollD4: rollD4,
    createState: createState,
    freeAction: freeAction,
    narrate: narrate
  };
})();
