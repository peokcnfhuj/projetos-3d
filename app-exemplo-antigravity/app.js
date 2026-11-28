(function () {
  "use strict";

  var MASTER_NUMBERS = { 11: true, 22: true, 33: true };

  var LIFE_PATH_DATA = {
    1: {
      title: "O Líder",
      interpretation:
        "Você carrega a energia da iniciativa, da coragem e dos novos começos. Sua jornada convida à autonomia e à confiança na própria visão, abrindo caminhos onde antes havia hesitação. Ao equilibrar determinação com escuta, sua liderança inspira outros a darem o primeiro passo."
    },
    2: {
      title: "O Diplomata",
      interpretation:
        "Sua essência valoriza a harmonia, a empatia e a construção de pontes entre pessoas e ideias. Você percebe sutilezas emocionais com facilidade e sabe transformar conflitos em diálogo sereno. Quando honra seus próprios limites sem perder a gentileza, sua presença traz equilíbrio duradouro."
    },
    3: {
      title: "O Comunicador",
      interpretation:
        "A criatividade, a expressão e o entusiasmo iluminam o seu percurso de vida. Você tem facilidade para dar forma às ideias por meio da palavra, da arte ou da troca espontânea com o mundo. Ao canalizar seu brilho com foco e constância, sua voz inspira leveza e renovação."
    },
    4: {
      title: "O Construtor",
      interpretation:
        "Disciplina, método e senso prático são os pilares que sustentam suas maiores realizações. Você transforma planos abstratos em estruturas sólidas, passo a passo, com paciência e comprometimento. Quando une organização à flexibilidade, constrói legados que resistem ao tempo."
    },
    5: {
      title: "O Aventureiro",
      interpretation:
        "Liberdade, curiosidade e movimento contínuo impulsionam sua evolução pessoal. Você aprende melhor na experiência direta, adaptando-se com agilidade às mudanças e descobrindo oportunidades no inesperado. Ao direcionar sua versatilidade com propósito, cada mudança amplia seus horizontes."
    },
    6: {
      title: "O Guardião",
      interpretation:
        "Responsabilidade afetiva, acolhimento e senso de justiça orientam suas escolhas diárias. Você tem vocação natural para cuidar, proteger e criar ambientes onde as pessoas se sintam seguras e valorizadas. Lembre-se de nutrir a si mesmo com a mesma dedicação que oferece aos outros."
    },
    7: {
      title: "O Buscador",
      interpretation:
        "Introspecção, pensamento analítico e sede de verdade definem sua caminhada. Você prefere ir além das aparências, investigando sentidos profundos por meio do estudo, do silêncio e da intuição. Ao compartilhar o que descobre sem se isolar demais, sua sabedoria se torna farol."
    },
    8: {
      title: "O Executivo",
      interpretation:
        "Visão estratégica, ambição ética e capacidade de realização marcam o seu destino. Você compreende o valor do esforço coordenado e sabe transformar recursos e talentos em resultados concretos. Quando o sucesso material caminha junto com a integridade, sua autoridade gera prosperidade coletiva."
    },
    9: {
      title: "O Humanitário",
      interpretation:
        "Compaixão, generosidade e visão abrangente conectam você a causas maiores que o interesse individual. Sua trajetória pede desapego do supérfluo e entrega consciente àquilo que eleva a vida em comunidade. Quanto mais você compartilha seus dons com sabedoria, mais pleno se torna o seu caminho."
    },
    11: {
      title: "O Iluminado",
      interpretation:
        "Como número mestre, você traz sensibilidade elevada, intuição aguçada e forte poder de inspiração. Sua mente capta conexões sutis e ideias visionárias que despertam consciência nas pessoas ao redor. O desafio é manter os pés no chão para transformar sua luz interior em ação serena e prática."
    },
    22: {
      title: "O Mestre Construtor",
      interpretation:
        "Você combina uma visão grandiosa com a capacidade rara de executá-la no mundo real. Este número mestre convoca você a erguer projetos de amplo alcance, unindo idealismo, estratégia e trabalho consistente. Ao confiar na própria escala sem se paralisar pela perfeição, você materializa o extraordinário."
    },
    33: {
      title: "O Mestre Curador",
      interpretation:
        "Este número mestre simboliza compaixão elevada, ensino pelo exemplo e serviço amoroso à coletividade. Sua presença tende a restaurar esperança e clareza em momentos de dúvida, guiando com ternura e firmeza. Ao cuidar do próprio equilíbrio emocional, sua capacidade de acolher e transformar se multiplica."
    }
  };

  var ORACLE_CARDS = [
    {
      name: "O Mago",
      arcana: "Arcano I",
      symbolLabel: "Símbolo: Lemniscata e Bastão Estelar",
      meaning:
        "O Mago anuncia que você já reúne os recursos, a clareza mental e a habilidade necessários para agir hoje. É um dia favorável para transformar ideias em iniciativas concretas com confiança e foco. Confie na sua capacidade de dar forma ao que deseja realizar.",
      svg:
        '<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="60" cy="60" r="48" stroke="#c89d3c" stroke-width="1" stroke-opacity="0.45"/>' +
        '<path d="M36 33c0-7.5 8.5-11 15.5-6.5L60 33l8.5-6.5C75.5 22 84 25.5 84 33s-8.5 11-15.5 6.5L60 33l-8.5 6.5C44.5 44 36 40.5 36 33Z" stroke="#f5dc8e" stroke-width="2" stroke-linejoin="round"/>' +
        '<line x1="60" y1="48" x2="60" y2="96" stroke="#e5c158" stroke-width="2.2" stroke-linecap="round"/>' +
        '<path d="M60 44l2.8 5.2L68 52l-5.2 2.8L60 60l-2.8-5.2L52 52l5.2-2.8L60 44Z" fill="#fbf1d4"/>' +
        '<circle cx="34" cy="74" r="2.2" fill="#c89d3c"/>' +
        '<circle cx="86" cy="74" r="2.2" fill="#c89d3c"/>' +
        '<path d="M48 96h24" stroke="#c89d3c" stroke-width="1.6" stroke-linecap="round"/>' +
        "</svg>"
    },
    {
      name: "A Sacerdotisa",
      arcana: "Arcano II",
      symbolLabel: "Símbolo: Lua Crescente entre Pilares",
      meaning:
        "A Sacerdotisa convida ao silêncio atento, à escuta da intuição e à observação antes de qualquer passo apressado. Nem tudo precisa ser revelado agora; há respostas amadurecendo nos bastidores. Observe os sinais sutis do dia e confie na sua sabedoria interior.",
      svg:
        '<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="60" cy="60" r="48" stroke="#c89d3c" stroke-width="1" stroke-opacity="0.45"/>' +
        '<rect x="28" y="30" width="9" height="60" rx="2" stroke="#c89d3c" stroke-width="1.7"/>' +
        '<rect x="83" y="30" width="9" height="60" rx="2" stroke="#c89d3c" stroke-width="1.7"/>' +
        '<path d="M65 37a19 19 0 1 0 13 32.8A15.5 15.5 0 0 1 65 37Z" stroke="#f5dc8e" stroke-width="2.1" stroke-linejoin="round"/>' +
        '<circle cx="60" cy="78" r="10" stroke="#e5c158" stroke-width="1.6"/>' +
        '<circle cx="60" cy="78" r="2.5" fill="#fbf1d4"/>' +
        "</svg>"
    },
    {
      name: "A Imperatriz",
      arcana: "Arcano III",
      symbolLabel: "Símbolo: Vênus e Coroa de Estrelas",
      meaning:
        "A Imperatriz traz uma atmosfera fértil para a criatividade, o prazer de criar e o cuidado genuíno com seus projetos e vínculos. Tudo o que recebe atenção paciente hoje tende a florescer com naturalidade e beleza. Permita-se nutrir suas ideias e desfrutar do presente sem pressa excessiva.",
      svg:
        '<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="60" cy="60" r="48" stroke="#c89d3c" stroke-width="1" stroke-opacity="0.45"/>' +
        '<circle cx="60" cy="54" r="17" stroke="#f5dc8e" stroke-width="2.1"/>' +
        '<line x1="60" y1="71" x2="60" y2="95" stroke="#f5dc8e" stroke-width="2.1" stroke-linecap="round"/>' +
        '<line x1="48" y1="83" x2="72" y2="83" stroke="#f5dc8e" stroke-width="2.1" stroke-linecap="round"/>' +
        '<path d="M60 22l2 4.5 4.5 2-4.5 2-2 4.5-2-4.5-4.5-2 4.5-2 2-4.5Z" fill="#fbf1d4"/>' +
        '<path d="M40 28l1.6 3.4 3.4 1.6-3.4 1.6-1.6 3.4-1.6-3.4-3.4-1.6 3.4-1.6 1.6-3.4Z" fill="#e5c158"/>' +
        '<path d="M80 28l1.6 3.4 3.4 1.6-3.4 1.6-1.6 3.4-1.6-3.4-3.4-1.6 3.4-1.6 1.6-3.4Z" fill="#e5c158"/>' +
        "</svg>"
    },
    {
      name: "O Imperador",
      arcana: "Arcano IV",
      symbolLabel: "Símbolo: Coroa e Cetro Solar",
      meaning:
        "O Imperador pede organização, limites claros e postura firme diante das decisões do dia. Ao colocar ordem nas prioridades e assumir o comando da própria rotina, você ganha segurança para avançar. A força verdadeira hoje nasce da disciplina tranquila e da coerência.",
      svg:
        '<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="60" cy="60" r="48" stroke="#c89d3c" stroke-width="1" stroke-opacity="0.45"/>' +
        '<path d="M32 50l10-16 18 12 18-12 10 16v12H32V50Z" stroke="#f5dc8e" stroke-width="2" stroke-linejoin="round"/>' +
        '<circle cx="60" cy="76" r="10" stroke="#e5c158" stroke-width="2"/>' +
        '<line x1="60" y1="62" x2="60" y2="96" stroke="#e5c158" stroke-width="2" stroke-linecap="round"/>' +
        '<line x1="48" y1="76" x2="72" y2="76" stroke="#e5c158" stroke-width="2" stroke-linecap="round"/>' +
        "</svg>"
    },
    {
      name: "O Hierofante",
      arcana: "Arcano V",
      symbolLabel: "Símbolo: Chaves Cruzadas da Sabedoria",
      meaning:
        "O Hierofante aponta para o valor do conhecimento sólido, dos princípios éticos e do aprendizado compartilhado. Buscar orientação confiável, revisar fundamentos ou ensinar algo que você domina trará clareza. Honre seus valores essenciais ao fazer escolhas importantes hoje.",
      svg:
        '<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="60" cy="60" r="48" stroke="#c89d3c" stroke-width="1" stroke-opacity="0.45"/>' +
        '<circle cx="42" cy="80" r="9" stroke="#f5dc8e" stroke-width="2"/>' +
        '<line x1="48" y1="74" x2="82" y2="40" stroke="#f5dc8e" stroke-width="2.1" stroke-linecap="round"/>' +
        '<path d="M74 48l6 6M79 43l5 5" stroke="#f5dc8e" stroke-width="2" stroke-linecap="round"/>' +
        '<circle cx="78" cy="80" r="9" stroke="#e5c158" stroke-width="2"/>' +
        '<line x1="72" y1="74" x2="38" y2="40" stroke="#e5c158" stroke-width="2.1" stroke-linecap="round"/>' +
        '<path d="M46 48l-6 6M41 43l-5 5" stroke="#e5c158" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M60 22l2.4 5 5.1 2.4-5.1 2.4-2.4 5-2.4-5-5.1-2.4 5.1-2.4L60 22Z" fill="#fbf1d4"/>' +
        "</svg>"
    },
    {
      name: "Os Enamorados",
      arcana: "Arcano VI",
      symbolLabel: "Símbolo: Anéis Entrelaçados e Estrela Guia",
      meaning:
        "Os Enamorados falam de sintonia, parcerias verdadeiras e decisões tomadas em alinhamento com o coração. O dia convida você a escolher com sinceridade aquilo que reflete quem você realmente é, em vez de agir apenas por impulso ou hábito. Quando razão e afeto caminham juntos, o caminho se abre com harmonia.",
      svg:
        '<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="60" cy="60" r="48" stroke="#c89d3c" stroke-width="1" stroke-opacity="0.45"/>' +
        '<circle cx="48" cy="68" r="18" stroke="#f5dc8e" stroke-width="2"/>' +
        '<circle cx="72" cy="68" r="18" stroke="#e5c158" stroke-width="2"/>' +
        '<path d="M60 25l3.2 7.8L71 36l-7.8 3.2L60 47l-3.2-7.8L49 36l7.8-3.2L60 25Z" fill="#fbf1d4"/>' +
        '<circle cx="60" cy="68" r="2.8" fill="#fbf1d4"/>' +
        "</svg>"
    },
    {
      name: "O Sol",
      arcana: "Arcano XIX",
      symbolLabel: "Símbolo: Sol Radiante de Dezesseis Raios",
      meaning:
        "O Sol irradia vitalidade, lucidez e alegria genuína para iluminar suas dúvidas e esforços. Situações antes nebulosas ganham clareza, favorecendo encontros sinceros, reconhecimento e otimismo realista. Acolha a energia positiva do dia e compartilhe seu entusiasmo com generosidade.",
      svg:
        '<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="60" cy="60" r="48" stroke="#c89d3c" stroke-width="1" stroke-opacity="0.45"/>' +
        '<circle cx="60" cy="60" r="18" stroke="#fbf1d4" stroke-width="2.2"/>' +
        '<circle cx="60" cy="60" r="9" stroke="#e5c158" stroke-width="1.4"/>' +
        '<g stroke="#f5dc8e" stroke-width="2" stroke-linecap="round">' +
        '<line x1="60" y1="22" x2="60" y2="34"/>' +
        '<line x1="60" y1="86" x2="60" y2="98"/>' +
        '<line x1="22" y1="60" x2="34" y2="60"/>' +
        '<line x1="86" y1="60" x2="98" y2="60"/>' +
        '<line x1="33" y1="33" x2="42" y2="42"/>' +
        '<line x1="78" y1="78" x2="87" y2="87"/>' +
        '<line x1="87" y1="33" x2="78" y2="42"/>' +
        '<line x1="42" y1="78" x2="33" y2="87"/>' +
        "</g>" +
        '<g stroke="#c89d3c" stroke-width="1.5" stroke-linecap="round">' +
        '<line x1="45" y1="25" x2="49" y2="35"/>' +
        '<line x1="75" y1="25" x2="71" y2="35"/>' +
        '<line x1="45" y1="95" x2="49" y2="85"/>' +
        '<line x1="75" y1="95" x2="71" y2="85"/>' +
        '<line x1="25" y1="45" x2="35" y2="49"/>' +
        '<line x1="95" y1="45" x2="85" y2="49"/>' +
        '<line x1="25" y1="75" x2="35" y2="71"/>' +
        '<line x1="95" y1="75" x2="85" y2="71"/>' +
        "</g>" +
        "</svg>"
    }
  ];

  function parseBirthDate(isoDate) {
    if (typeof isoDate !== "string") {
      return null;
    }

    var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
    if (!match) {
      return null;
    }

    var year = Number(match[1]);
    var month = Number(match[2]);
    var day = Number(match[3]);

    if (year < 1000 || year > 9999 || month < 1 || month > 12 || day < 1 || day > 31) {
      return null;
    }

    var check = new Date(year, month - 1, day);
    check.setFullYear(year);

    if (
      check.getFullYear() !== year ||
      check.getMonth() !== month - 1 ||
      check.getDate() !== day
    ) {
      return null;
    }

    return {
      dayStr: match[3],
      monthStr: match[2],
      yearStr: match[1]
    };
  }

  function calculateLifePath(isoDate) {
    var parsed = parseBirthDate(isoDate);
    if (!parsed) {
      return null;
    }

    var formattedDate = parsed.dayStr + "/" + parsed.monthStr + "/" + parsed.yearStr;
    var digits = (parsed.dayStr + parsed.monthStr + parsed.yearStr).split("").map(Number);

    var steps = [];
    var sum = digits.reduce(function (acc, digit) {
      return acc + digit;
    }, 0);
    steps.push({ digits: digits, sum: sum });

    while (sum > 9 && !MASTER_NUMBERS[sum]) {
      digits = String(sum).split("").map(Number);
      sum = digits.reduce(function (acc, digit) {
        return acc + digit;
      }, 0);
      steps.push({ digits: digits, sum: sum });
    }

    return {
      number: sum,
      isMaster: Boolean(MASTER_NUMBERS[sum]),
      formattedDate: formattedDate,
      steps: steps
    };
  }

  function formatBreakdown(calculation) {
    var parts = calculation.steps.map(function (step) {
      return step.digits.join(" + ") + " = " + step.sum;
    });

    var text = calculation.formattedDate + " → " + parts.join(" → ");
    if (calculation.isMaster) {
      text += " (número mestre preservado)";
    }
    return text;
  }

  function drawRandomCardIndex(previousIndex) {
    var total = ORACLE_CARDS.length;
    if (previousIndex === null || previousIndex < 0 || previousIndex >= total) {
      return Math.floor(Math.random() * total);
    }
    var offset = Math.floor(Math.random() * (total - 1));
    return (previousIndex + 1 + offset) % total;
  }

  function initTabs(tabButtons, tabPanels) {
    function activateTab(targetBtn, moveFocus) {
      var targetPanelId = targetBtn.getAttribute("aria-controls");

      tabButtons.forEach(function (btn) {
        var isSelected = btn === targetBtn;
        btn.classList.toggle("is-active", isSelected);
        btn.setAttribute("aria-selected", isSelected ? "true" : "false");
        btn.setAttribute("tabindex", isSelected ? "0" : "-1");
      });

      tabPanels.forEach(function (panel) {
        var isTarget = panel.id === targetPanelId;
        panel.classList.toggle("is-active", isTarget);
        panel.hidden = !isTarget;
      });

      if (moveFocus) {
        targetBtn.focus();
      }
    }

    tabButtons.forEach(function (btn, index) {
      btn.addEventListener("click", function () {
        activateTab(btn, false);
      });

      btn.addEventListener("keydown", function (event) {
        var nextIndex = null;
        if (event.key === "ArrowRight") {
          nextIndex = (index + 1) % tabButtons.length;
        } else if (event.key === "ArrowLeft") {
          nextIndex = (index - 1 + tabButtons.length) % tabButtons.length;
        } else if (event.key === "Home") {
          nextIndex = 0;
        } else if (event.key === "End") {
          nextIndex = tabButtons.length - 1;
        }

        if (nextIndex !== null) {
          event.preventDefault();
          activateTab(tabButtons[nextIndex], true);
        }
      });
    });
  }

  function initLifePath() {
    var form = document.getElementById("lifepath-form");
    var dateInput = document.getElementById("birth-date");
    var errorEl = document.getElementById("birth-date-error");
    var resultBox = document.getElementById("lifepath-result");
    var numberEl = document.getElementById("result-number");
    var masterBadgeEl = document.getElementById("result-master-badge");
    var titleEl = document.getElementById("result-title");
    var interpretationEl = document.getElementById("result-interpretation");
    var breakdownEl = document.getElementById("result-breakdown");

    function showError(message) {
      errorEl.textContent = message;
      errorEl.hidden = false;
      dateInput.setAttribute("aria-invalid", "true");
    }

    function clearError() {
      errorEl.textContent = "";
      errorEl.hidden = true;
      dateInput.removeAttribute("aria-invalid");
    }

    dateInput.addEventListener("input", clearError);

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var rawValue = dateInput.value;
      if (!rawValue) {
        showError("Selecione sua data de nascimento para calcular.");
        dateInput.focus();
        return;
      }

      var calculation = calculateLifePath(rawValue);
      if (!calculation || !LIFE_PATH_DATA[calculation.number]) {
        showError("Informe uma data de nascimento válida.");
        dateInput.focus();
        return;
      }

      clearError();

      var profile = LIFE_PATH_DATA[calculation.number];
      numberEl.textContent = String(calculation.number);
      masterBadgeEl.hidden = !calculation.isMaster;
      titleEl.textContent = profile.title;
      interpretationEl.textContent = profile.interpretation;
      breakdownEl.textContent = formatBreakdown(calculation);

      // Re-dispara animação suave ao recalcular
      resultBox.hidden = false;
      resultBox.style.animation = "none";
      void resultBox.offsetWidth;
      resultBox.style.animation = "";
    });
  }

  function initOracle() {
    var initialBox = document.getElementById("oracle-initial");
    var revealedBox = document.getElementById("oracle-revealed");
    var cardBackBtn = document.getElementById("card-back-trigger");
    var drawBtn = document.getElementById("btn-sortear");
    var redrawBtn = document.getElementById("btn-sortear-outra");

    var cardFace = document.getElementById("tarot-card-face");
    var arcanaEl = document.getElementById("card-arcana");
    var symbolEl = document.getElementById("card-symbol");
    var symbolLabelEl = document.getElementById("card-symbol-label");
    var nameEl = document.getElementById("card-name");
    var meaningEl = document.getElementById("card-meaning");

    var currentCardIndex = null;

    function revealCard() {
      var nextIndex = drawRandomCardIndex(currentCardIndex);
      currentCardIndex = nextIndex;
      var card = ORACLE_CARDS[nextIndex];

      arcanaEl.textContent = card.arcana;
      symbolEl.innerHTML = card.svg;
      symbolLabelEl.textContent = card.symbolLabel;
      nameEl.textContent = card.name;
      meaningEl.textContent = card.meaning;

      initialBox.hidden = true;
      revealedBox.hidden = false;

      cardFace.classList.remove("is-animating");
      void cardFace.offsetWidth;
      cardFace.classList.add("is-animating");
    }

    drawBtn.addEventListener("click", revealCard);
    cardBackBtn.addEventListener("click", revealCard);
    redrawBtn.addEventListener("click", revealCard);
  }

  /* =========================================================
     NUMEROLOGIA — MOTOR (JORNAL ARCANUM ASTROFLOW)
     Nota: caminhoVida abaixo usa redução separada de mês/dia/ano
     e é exclusivo das novas ferramentas de Numerologia.
     NÃO substitui calculateLifePath() da aba Início -> Caminho de Vida.
     ========================================================= */

  var PIT = {
    A: 1, B: 2, C: 3, D: 4, E: 5, F: 6, G: 7, H: 8, I: 9,
    J: 1, K: 2, L: 3, M: 4, N: 5, O: 6, P: 7, Q: 8, R: 9,
    S: 1, T: 2, U: 3, V: 4, W: 5, X: 6, Y: 7, Z: 8
  };

  var CAL = {
    A: 1, B: 2, C: 3, D: 4, E: 5, F: 8, G: 3, H: 5, I: 1,
    J: 1, K: 2, L: 3, M: 4, N: 5, O: 7, P: 8, Q: 1, R: 2,
    S: 3, T: 4, U: 6, V: 6, W: 6, X: 5, Y: 1, Z: 7
  };

  var VOG = new Set(["A", "E", "I", "O", "U"]);
  var MESTRES = [11, 22, 33];
  var DIVIDAS = [13, 14, 16, 19];

  function limpa(s) {
    return (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
  }

  function somaDig(n) {
    return String(n).split("").reduce(function (a, c) {
      return a + +c;
    }, 0);
  }

  function reduzir(n, passos) {
    var cadeia = [n];
    while (n > 9 && !MESTRES.includes(n)) {
      n = somaDig(n);
      cadeia.push(n);
    }
    if (passos) {
      passos.push("Redução: " + cadeia.join(" → "));
    }
    return n;
  }

  function detectar(n, tags) {
    if (MESTRES.includes(n)) {
      tags.push('<span class="tag gold">Número Mestre ' + n + "</span>");
    }
    if (DIVIDAS.includes(n)) {
      tags.push('<span class="tag red">Dívida Cármica ' + n + " — veja a explicação na seção Referência</span>");
    }
  }

  var INTERP = {
    1: {
      t: "O Líder",
      x: "Independência, iniciativa e pioneirismo. Quem carrega o 1 veio abrir caminho: autonomia, coragem de começar e identidade forte. Sombra: teimosia, impaciência e dificuldade de pedir ajuda. Lição: liderar sem dominar."
    },
    2: {
      t: "O Diplomata",
      x: "Sensibilidade, parceria e mediação. O 2 sente o ambiente antes de agir e constrói pontes. Dom da escuta e da cooperação. Sombra: dependência emocional e medo de conflito. Lição: harmonizar sem se anular."
    },
    3: {
      t: "O Comunicador",
      x: "Expressão, criatividade e alegria. O 3 veio falar, escrever, criar e espalhar leveza. Dom da palavra e do humor. Sombra: dispersão e superficialidade. Lição: dar profundidade ao que expressa."
    },
    4: {
      t: "O Construtor",
      x: "Ordem, trabalho e base sólida. O 4 constrói o que dura: método, constância e responsabilidade. Sombra: rigidez e medo de mudar. Lição: estrutura sem prisão."
    },
    5: {
      t: "O Livre",
      x: "Mudança, movimento e experiência. O 5 aprende vivendo: viagens, novidades e liberdade são o seu alimento. Sombra: inquietação e excessos. Lição: liberdade com direção."
    },
    6: {
      t: "O Guardião",
      x: "Amor, família e responsabilidade afetiva. O 6 cuida, harmoniza o lar e serve à comunidade. Dom do conselho e da beleza. Sombra: controle e sacrifício excessivo. Lição: cuidar sem se cobrar perfeição."
    },
    7: {
      t: "O Buscador",
      x: "Análise, introspecção e espiritualidade. O 7 precisa entender o que está por trás das coisas: estudo, fé e silêncio. Sombra: isolamento e desconfiança. Lição: confiar também no que não se prova."
    },
    8: {
      t: "O Realizador",
      x: "Poder material, ambição e resultado. O 8 lida com dinheiro, autoridade e grandes realizações. Dom executivo. Sombra: materialismo e dureza. Lição: poder a serviço de um propósito."
    },
    9: {
      t: "O Humanitário",
      x: "Compaixão, sabedoria e entrega. O 9 fecha o ciclo: compreende todos os outros números e serve ao coletivo. Sombra: dificuldade de desapegar e encerrar. Lição: amar sem possuir."
    },
    11: {
      t: "O Iluminado (Mestre)",
      x: "Intuição elevada e inspiração. O 11 é o 2 em voltagem espiritual: canaliza ideias que iluminam os outros. Dom mediúnico e visionário. Sombra: tensão nervosa e medo da própria luz. Lição: transformar sensibilidade em farol, não em fardo."
    },
    22: {
      t: "O Mestre Construtor",
      x: "O número de maior força prática: une a visão do 11 à obra do 4. Veio realizar projetos grandes, que beneficiam muita gente e ficam para a história. Sombra: desistir por achar a missão grande demais. Lição: construir passo a passo o que a intuição já viu pronto."
    },
    33: {
      t: "O Mestre Curador",
      x: "Amor em escala coletiva: ensinar, curar e elevar. O 33 é o 6 transfigurado em missão — o mestre do amor incondicional. Sombra: martírio e esgotamento. Lição: servir sem se sacrificar até desaparecer."
    }
  };

  function interpHTML(n) {
    var i = INTERP[n];
    return i ? "<p><b>" + i.t + ":</b> " + i.x + "</p>" : "<p>Número " + n + ".</p>";
  }

  function nomeSoma(nome, tipo) {
    var L = limpa(nome).split("");
    var soma = 0;
    var partes = [];
    var usados = [];
    L.forEach(function (ch) {
      if (!PIT[ch]) return;
      var ehVog = VOG.has(ch);
      if (tipo === "vogais" && !ehVog) return;
      if (tipo === "consoantes" && ehVog) return;
      soma += PIT[ch];
      partes.push(ch + "=" + PIT[ch]);
      usados.push(ch);
    });
    return { soma: soma, partes: partes, usados: usados };
  }

  function dataPartes(ds) {
    var parsed = parseBirthDate(ds);
    if (!parsed) return null;
    return {
      ano: Number(parsed.yearStr),
      mes: Number(parsed.monthStr),
      dia: Number(parsed.dayStr)
    };
  }

  function reduzDataParte(n) {
    var c = [n];
    while (n > 9 && !MESTRES.includes(n)) {
      n = somaDig(n);
      c.push(n);
    }
    return { valor: n, cadeia: c };
  }

  function caminhoVida(ds) {
    var p = dataPartes(ds);
    if (!p) return null;
    var m = reduzDataParte(p.mes);
    var d = reduzDataParte(p.dia);
    var anoSoma = String(p.ano).split("").reduce(function (a, c) {
      return a + +c;
    }, 0);
    var a = reduzDataParte(anoSoma);
    var total = m.valor + d.valor + a.valor;
    var passos = [
      "Mês " + p.mes + " → " + m.cadeia.join(" → "),
      "Dia " + p.dia + " → " + d.cadeia.join(" → "),
      "Ano " + p.ano + " → soma dos dígitos = " + anoSoma + " → " + a.cadeia.join(" → "),
      "Soma final: " + m.valor + " + " + d.valor + " + " + a.valor + " = " + total
    ];
    var preMaster = total;
    var v = reduzir(total, passos);
    return { valor: v, passos: passos, preMaster: preMaster };
  }

  function anoPessoalTexto(v) {
    var T = {
      1: "Ano de começos: plante, inicie, assuma a liderança da própria vida. Tudo que começa agora define o ciclo de 9 anos.",
      2: "Ano de parcerias e paciência: cultive relações, diplomacia e escuta. Não force — gestacione.",
      3: "Ano de expressão: comunique, crie, apareça. Vida social e palavra em alta.",
      4: "Ano de trabalho e ordem: construa a base, organize finanças e saúde. Sem atalhos.",
      5: "Ano de mudanças: viagens, viradas e liberdade. O inesperado é o tema — adapte-se.",
      6: "Ano de família e compromisso: lar, amor e responsabilidades afetivas no centro.",
      7: "Ano de estudo e introspecção: recolha-se, pesquise, cuide do espírito. Menos palco, mais profundidade.",
      8: "Ano de colheita e poder: negócios, dinheiro e reconhecimento. Assuma o comando.",
      9: "Ano de fechamento: encerre ciclos, perdoe, desapegue. Não comece o novo — limpe o terreno.",
      11: "Ano Mestre de intuição: inspiração e chamados espirituais fortes. Sirva de farol.",
      22: "Ano Mestre de construção: um projeto grande pode nascer e ficar. Pense em legado.",
      33: "Ano Mestre de cura: amor e serviço aos outros em escala maior. Cuide de si também."
    };
    return "<p><b>Leitura do ano:</b> " + (T[v] || "") + "</p>";
  }

  var DESAFIO_TXT = {
    0: 'Desafio 0 (o "tudo ou nada"): todas as lições juntas — velhos padrões pedem revisão completa; a saída é consciência e escolha madura.',
    1: "Desafio 1: afirmar-se sem passar por cima dos outros — independência com respeito.",
    2: "Desafio 2: sensibilidade sem se ferir com tudo — diplomacia e limites emocionais.",
    3: "Desafio 3: expressar o que sente sem medo de julgamento — palavra livre e criativa.",
    4: "Desafio 4: ordem sem rigidez — disciplina que serve à vida, não o contrário.",
    5: "Desafio 5: liberdade sem fuga — mudar por crescimento, não por tédio ou medo.",
    6: "Desafio 6: responsabilidade sem controle — aceitar o outro como ele é.",
    7: "Desafio 7: fé e profundidade sem isolamento — confiar no invisível e nas pessoas.",
    8: "Desafio 8: dinheiro e poder sem medo nem obsessão — prosperidade com ética."
  };

  function compatTxt(a, b) {
    var par = [Math.min(a, b), Math.max(a, b)].join("-");
    var harmonicos = {
      "1-1": "Dois líderes: fogo com fogo — funciona com territórios claros.",
      "1-5": "Aventura e movimento: casal que não para.",
      "1-9": "O pioneiro e o sábio: admiração mútua.",
      "2-6": "A dupla do cuidado: lar, afeto e parceria profunda.",
      "2-2": "Sensibilidade em dobro: telepatia afetiva, cuidado com carência.",
      "3-6": "Alegria e família: casal anfitrião, casa cheia.",
      "3-5": "Diversão garantida: conversa e novidade sem fim.",
      "4-8": "Construção e resultado: dupla que levanta patrimônio.",
      "6-6": "Amor e compromisso em dobro: risco de cobrança mútua.",
      "7-7": "Dois mundos internos: cumplicidade silenciosa.",
      "8-8": "Poder em dobro: sucesso ou disputa — depende do propósito.",
      "9-9": "Almas antigas: compaixão e missão compartilhada."
    };
    if (harmonicos[par]) return harmonicos[par];

    var elementos = {
      1: "fogo/terra prática",
      2: "água sensível",
      3: "ar expressivo",
      4: "terra firme",
      5: "ar livre",
      6: "água acolhedora",
      7: "água profunda",
      8: "terra realizadora",
      9: "fogo compassivo",
      11: "intuição",
      22: "construção",
      33: "cura"
    };
    var el = function (n) {
      return elementos[n] || "";
    };
    return "Combinação " + a + " (" + el(a) + ") com " + b + " (" + el(b) + "): números diferentes se complementam quando cada um respeita o ritmo do outro — o " + a + " traz a sua marca e o " + b + " responde com a dele; a tradução entre os dois mundos é o trabalho (e o tempero) da relação.";
  }

  function detectarUnicos(valores) {
    var tags = [];
    var vistos = {};
    valores.forEach(function (n) {
      if (vistos[n]) return;
      vistos[n] = true;
      detectar(n, tags);
    });
    return tags;
  }

  function reduzUmDigito(n) {
    while (n > 9) {
      n = somaDig(n);
    }
    return n;
  }

  var NUM_DIVIDAS_INFO = [
    {
      num: 13,
      titulo: "Dívida Cármica 13 → 4",
      texto: "13 vira 4 e cobra trabalho e método de quem buscou atalhos."
    },
    {
      num: 14,
      titulo: "Dívida Cármica 14 → 5",
      texto: "14 vira 5 e cobra moderação de quem abusou da liberdade."
    },
    {
      num: 16,
      titulo: "Dívida Cármica 16 → 7",
      texto: "16 vira 7, a Torre, derruba o orgulho para nascer fé verdadeira."
    },
    {
      num: 19,
      titulo: "Dívida Cármica 19 → 1",
      texto: "19 vira 1 e cobra liderança limpa de quem usou o poder para si."
    }
  ];

  var NUMTOOLS = [
    {
      id: "exp",
      t: "Expressão / Destino",
      d: "Soma de todas as letras do nome completo de nascimento: o que você veio manifestar no mundo, seus talentos e a sua missão prática.",
      f: "nome",
      fn: function (nm) {
        if (!nm || !nm.trim()) return { erro: "Informe seu nome completo para calcular." };
        var s = nomeSoma(nm, "todas");
        if (!s.usados.length) return { erro: "Informe um nome com letras válidas para calcular." };
        var passos = ["Letras: " + s.partes.join(" + "), "Total bruto: " + s.soma];
        var v = reduzir(s.soma, passos);
        return { v: v, passos: passos.join("\n"), tags: detectarUnicos([s.soma, v]) };
      }
    },
    {
      id: "alma",
      t: "Alma / Desejo da Alma",
      d: "Soma só das vogais do nome completo: o desejo íntimo, o que alimenta você por dentro — mesmo quando ninguém está vendo.",
      f: "nome",
      fn: function (nm) {
        if (!nm || !nm.trim()) return { erro: "Informe seu nome completo para calcular." };
        var s = nomeSoma(nm, "vogais");
        if (!s.usados.length) return { erro: "Nenhuma vogal encontrada no nome informado." };
        var passos = ["Vogais: " + s.partes.join(" + "), "Total bruto: " + s.soma];
        var v = reduzir(s.soma, passos);
        return { v: v, passos: passos.join("\n"), tags: detectarUnicos([s.soma, v]) };
      }
    },
    {
      id: "pers",
      t: "Personalidade",
      d: "Soma só das consoantes do nome completo: a imagem que você projeta, como os outros enxergam você à primeira vista.",
      f: "nome",
      fn: function (nm) {
        if (!nm || !nm.trim()) return { erro: "Informe seu nome completo para calcular." };
        var s = nomeSoma(nm, "consoantes");
        if (!s.usados.length) return { erro: "Nenhuma consoante encontrada no nome informado." };
        var passos = ["Consoantes: " + s.partes.join(" + "), "Total bruto: " + s.soma];
        var v = reduzir(s.soma, passos);
        return { v: v, passos: passos.join("\n"), tags: detectarUnicos([s.soma, v]) };
      }
    },
    {
      id: "aniv",
      t: "Número do Aniversário",
      d: "O dia do nascimento reduzido: um talento específico que acompanha você a vida inteira e aparece com naturalidade.",
      f: "data",
      fn: function (ds) {
        var p = dataPartes(ds);
        if (!p) return { erro: "Informe uma data de nascimento válida para calcular." };
        var r = reduzDataParte(p.dia);
        return {
          v: r.valor,
          passos: "Dia " + p.dia + " → " + r.cadeia.join(" → "),
          tags: detectarUnicos([p.dia, r.valor])
        };
      }
    },
    {
      id: "mat",
      t: "Maturidade",
      d: "Caminho de Vida + Expressão, reduzidos: quem você se torna na segunda metade da vida, quando os dois números se fundem num propósito só.",
      f: "nome+data",
      fn: function (nm, ds) {
        var ex = nomeSoma(nm, "todas");
        var cv = caminhoVida(ds);
        if (!ex.usados.length && !cv) {
          return { erro: "Informe seu nome completo e uma data de nascimento válida." };
        }
        if (!ex.usados.length) return { erro: "Informe seu nome completo para calcular." };
        if (!cv) return { erro: "Informe uma data de nascimento válida." };

        var exV = reduzir(ex.soma, []);
        var tot = cv.valor + exV;
        var passos = [
          "Caminho de Vida: " + cv.valor,
          "Expressão: " + ex.soma + " → " + exV,
          "Soma: " + cv.valor + " + " + exV + " = " + tot
        ];
        var v = reduzir(tot, passos);
        return { v: v, passos: passos.join("\n"), tags: detectarUnicos([tot, v]) };
      }
    },
    {
      id: "equi",
      t: "Equilíbrio",
      d: "Soma das iniciais do primeiro nome, do nome do meio e do último sobrenome: como você reage sob pressão e onde busca o seu centro.",
      f: "nome",
      fn: function (nm) {
        var partes = limpa(nm)
          .split(/\s+/)
          .map(function (palavra) {
            return palavra.replace(/[^A-Z]/g, "");
          })
          .filter(Boolean);
        if (partes.length < 2) {
          return { erro: "Escreva pelo menos nome e sobrenome." };
        }
        var ini = [];
        if (partes.length === 2) {
          ini.push(partes[0][0], partes[1][0]);
        } else {
          ini.push(partes[0][0], partes[1][0], partes[partes.length - 1][0]);
        }
        var soma = ini.reduce(function (a, c) {
          return a + PIT[c];
        }, 0);
        var passos = [
          "Iniciais: " + ini.map(function (c) { return c + "=" + PIT[c]; }).join(" + "),
          "Total: " + soma
        ];
        var v = reduzir(soma, passos);
        return { v: v, passos: passos.join("\n"), tags: detectarUnicos([soma, v]) };
      }
    },
    {
      id: "anop",
      t: "Ano Pessoal",
      d: "Mês + dia do nascimento + ano atual, reduzidos: o tema do seu ano, que vai do seu aniversário ao próximo. Aqui usamos o ano civil vigente para leitura imediata.",
      f: "data",
      fn: function (ds) {
        var p = dataPartes(ds);
        if (!p) return { erro: "Informe uma data de nascimento válida para calcular." };
        var ano = new Date().getFullYear();
        var m = reduzDataParte(p.mes);
        var d = reduzDataParte(p.dia);
        var a = reduzDataParte(somaDig(ano));
        var tot = m.valor + d.valor + a.valor;
        var passos = [
          "Mês de nascimento: " + m.cadeia.join(" → "),
          "Dia de nascimento: " + d.cadeia.join(" → "),
          "Ano " + ano + ": " + a.cadeia.join(" → "),
          "Soma: " + m.valor + " + " + d.valor + " + " + a.valor + " = " + tot
        ];
        var v = reduzir(tot, passos);
        return {
          v: v,
          passos: passos.join("\n"),
          tags: detectarUnicos([tot, v]),
          extra: anoPessoalTexto(v)
        };
      }
    },
    {
      id: "mesp",
      t: "Mês Pessoal",
      d: "Ano Pessoal + mês atual: a energia do mês que você está vivendo agora.",
      f: "data",
      fn: function (ds) {
        var ap = NUMTOOLS.find(function (t) { return t.id === "anop"; }).fn(ds);
        if (!ap || ap.erro) return ap || { erro: "Informe uma data de nascimento válida para calcular." };
        var mes = new Date().getMonth() + 1;
        var tot = ap.v + mes;
        var passos = ["Ano Pessoal: " + ap.v, "Mês atual: " + mes, "Soma: " + ap.v + " + " + mes + " = " + tot];
        var v = reduzir(tot, passos);
        return { v: v, passos: passos.join("\n"), tags: detectarUnicos([tot, v]) };
      }
    },
    {
      id: "diap",
      t: "Dia Pessoal",
      d: "Mês Pessoal + dia atual: a vibração de hoje para você — o melhor uso do dia.",
      f: "data",
      fn: function (ds) {
        var mp = NUMTOOLS.find(function (t) { return t.id === "mesp"; }).fn(ds);
        if (!mp || mp.erro) return mp || { erro: "Informe uma data de nascimento válida para calcular." };
        var dia = new Date().getDate();
        var tot = mp.v + dia;
        var passos = ["Mês Pessoal: " + mp.v, "Dia de hoje: " + dia, "Soma: " + mp.v + " + " + dia + " = " + tot];
        var v = reduzir(tot, passos);
        return { v: v, passos: passos.join("\n"), tags: detectarUnicos([tot, v]) };
      }
    },
    {
      id: "casa",
      t: "Número da Casa",
      d: "Soma de todos os dígitos do endereço (número da casa/prédio e complemento numérico): a energia que o lar emite e pede de quem mora nele.",
      f: "texto",
      label: "Endereço ou número do imóvel",
      ph: "Ex.: Rua das Flores, 1234, ap. 56",
      fn: function (tx) {
        if (!tx || !tx.trim()) return { erro: "Informe o endereço ou número do imóvel para calcular." };
        var dig = tx.replace(/\D/g, "");
        if (!dig.length) {
          return { erro: "Inclua os dígitos do endereço (número da casa, prédio ou apartamento)." };
        }
        var soma = dig.split("").reduce(function (a, c) {
          return a + +c;
        }, 0);
        var passos = ["Dígitos do endereço: " + dig.split("").join(" + "), "Total: " + soma];
        var v = reduzir(soma, passos);
        return { v: v, passos: passos.join("\n"), tags: detectarUnicos([soma, v]) };
      }
    },
    {
      id: "nomeq",
      t: "Número do Nome",
      d: "Analise qualquer nome: empresa, projeto, filho, nome artístico ou nome social. Soma de todas as letras no sistema pitagórico.",
      f: "texto",
      label: "Nome, projeto ou marca",
      ph: "Ex.: nome da empresa, do projeto ou do bebê",
      fn: function (tx) {
        if (!tx || !tx.trim()) return { erro: "Digite um nome ou expressão para calcular." };
        var s = nomeSoma(tx, "todas");
        if (!s.usados.length) return { erro: "Informe um texto com letras válidas para calcular." };
        var passos = ["Letras: " + s.partes.join(" + "), "Total bruto: " + s.soma];
        var v = reduzir(s.soma, passos);
        return { v: v, passos: passos.join("\n"), tags: detectarUnicos([s.soma, v]) };
      }
    },
    {
      id: "dataq",
      t: "Numerologia de qualquer data",
      d: "A vibração de uma data qualquer — casamento, abertura de empresa, viagem, assinatura. Some todos os dígitos da data e reduza.",
      f: "data",
      label: "Data escolhida",
      fn: function (ds) {
        var p = dataPartes(ds);
        if (!p) return { erro: "Informe uma data válida para calcular." };
        var dig = (String(p.dia) + String(p.mes) + String(p.ano)).split("");
        var soma = dig.reduce(function (a, c) {
          return a + +c;
        }, 0);
        var passos = ["Dígitos: " + dig.join(" + "), "Total: " + soma];
        var v = reduzir(soma, passos);
        return { v: v, passos: passos.join("\n"), tags: detectarUnicos([soma, v]) };
      }
    }
  ];

  function createFieldGroup(id, labelText, type, placeholder) {
    var group = document.createElement("div");
    group.className = "field-group";

    var label = document.createElement("label");
    label.className = "field-label";
    label.setAttribute("for", id);
    label.textContent = labelText;

    var input = document.createElement("input");
    input.type = type;
    input.id = id;
    input.name = id;
    input.className = (type === "date" || type === "time" || type === "month") ? "date-input" : "text-input";
    if (placeholder) {
      input.placeholder = placeholder;
    }

    group.appendChild(label);
    group.appendChild(input);
    return { group: group, input: input };
  }

  function renderToolResult(resBox, bigValue, titleText, bodyHTML, stepsText, tagsHTML, isCompound, subtitleText) {
    resBox.innerHTML = "";

    var head = document.createElement("div");
    head.className = "tool-result-head";

    var bigEl = document.createElement("div");
    bigEl.className = "tool-result-number" + (isCompound ? " is-compound" : "");
    bigEl.textContent = String(bigValue);
    head.appendChild(bigEl);

    if (titleText) {
      var titleEl = document.createElement("h4");
      titleEl.className = "tool-result-title";
      titleEl.textContent = titleText;
      head.appendChild(titleEl);
    }

    if (subtitleText) {
      var subEl = document.createElement("p");
      subEl.className = "tool-result-sub";
      subEl.textContent = subtitleText;
      head.appendChild(subEl);
    }

    if (tagsHTML && tagsHTML.length) {
      var tagsWrap = document.createElement("div");
      tagsWrap.className = "tool-tags";
      tagsWrap.innerHTML = tagsHTML.join(" ");
      head.appendChild(tagsWrap);
    }

    resBox.appendChild(head);

    if (bodyHTML) {
      var bodyEl = document.createElement("div");
      bodyEl.className = "tool-result-body";
      bodyEl.innerHTML = bodyHTML;
      resBox.appendChild(bodyEl);
    }

    if (stepsText) {
      var stepsEl = document.createElement("div");
      stepsEl.className = "steps";
      stepsEl.textContent = stepsText;
      resBox.appendChild(stepsEl);
    }

    resBox.hidden = false;
    resBox.style.animation = "none";
    void resBox.offsetWidth;
    resBox.style.animation = "";
  }

  function createToolCard(id, title, desc) {
    var card = document.createElement("article");
    card.className = "tool";
    card.id = "tool-" + id;

    var h3 = document.createElement("h3");
    h3.className = "tool-title";
    h3.textContent = title;

    var p = document.createElement("p");
    p.className = "tool-desc";
    p.textContent = desc;

    var form = document.createElement("form");
    form.className = "tool-form";
    form.noValidate = true;

    var errorEl = document.createElement("p");
    errorEl.className = "field-error";
    errorEl.setAttribute("role", "alert");
    errorEl.hidden = true;

    var btn = document.createElement("button");
    btn.type = "submit";
    btn.className = "btn btn-gold btn-full";
    btn.textContent = "Calcular";

    var resBox = document.createElement("div");
    resBox.className = "tool-result";
    resBox.id = "res-" + id;
    resBox.setAttribute("aria-live", "polite");
    resBox.hidden = true;

    card.appendChild(h3);
    card.appendChild(p);
    card.appendChild(form);
    card.appendChild(resBox);

    function showError(msg, focusInput) {
      errorEl.textContent = msg;
      errorEl.hidden = false;
      resBox.hidden = true;
      if (focusInput) {
        focusInput.setAttribute("aria-invalid", "true");
        focusInput.focus();
      }
    }

    function clearError(inputs) {
      errorEl.textContent = "";
      errorEl.hidden = true;
      if (inputs) {
        inputs.forEach(function (inp) {
          inp.removeAttribute("aria-invalid");
        });
      }
    }

    return {
      card: card,
      form: form,
      errorEl: errorEl,
      btn: btn,
      resBox: resBox,
      showError: showError,
      clearError: clearError
    };
  }

  function buildNumTools() {
    var box = document.getElementById("num-tools");
    if (!box) return;
    box.innerHTML = "";

    // 1 a 12: ferramentas padrão da lista NUMTOOLS
    NUMTOOLS.forEach(function (t) {
      var ui = createToolCard(t.id, t.t, t.d);
      var inputs = [];
      var inNome = null;
      var inData = null;
      var inTxt = null;

      if (t.f === "data") {
        var fData = createFieldGroup("in-" + t.id + "-data", t.label || "Data de nascimento", "date");
        ui.form.appendChild(fData.group);
        inData = fData.input;
        inputs.push(inData);
      } else if (t.f === "nome") {
        var fNome = createFieldGroup("in-" + t.id + "-nome", "Nome completo", "text", "Nome completo de nascimento");
        ui.form.appendChild(fNome.group);
        inNome = fNome.input;
        inputs.push(inNome);
      } else if (t.f === "nome+data") {
        var fNdNome = createFieldGroup("in-" + t.id + "-nome", "Nome completo", "text", "Nome completo de nascimento");
        var fNdData = createFieldGroup("in-" + t.id + "-data", "Data de nascimento", "date");
        ui.form.appendChild(fNdNome.group);
        ui.form.appendChild(fNdData.group);
        inNome = fNdNome.input;
        inData = fNdData.input;
        inputs.push(inNome, inData);
      } else if (t.f === "texto") {
        var fTxt = createFieldGroup("in-" + t.id + "-txt", t.label || "Texto", "text", t.ph || "");
        ui.form.appendChild(fTxt.group);
        inTxt = fTxt.input;
        inputs.push(inTxt);
      }

      ui.form.appendChild(ui.errorEl);
      ui.form.appendChild(ui.btn);

      inputs.forEach(function (inp) {
        inp.addEventListener("input", function () {
          ui.clearError(inputs);
        });
      });

      ui.form.addEventListener("submit", function (event) {
        event.preventDefault();
        var r = null;
        if (t.f === "data") r = t.fn(inData.value);
        else if (t.f === "nome") r = t.fn(inNome.value);
        else if (t.f === "nome+data") r = t.fn(inNome.value, inData.value);
        else if (t.f === "texto") r = t.fn(inTxt.value);

        if (!r || r.erro) {
          ui.showError((r && r.erro) || "Preencha os dados pedidos acima para calcular.", inputs[0]);
          return;
        }

        ui.clearError(inputs);
        var titleText = INTERP[r.v] ? INTERP[r.v].t : "";
        var bodyHTML = interpHTML(r.v) + (r.extra || "");
        renderToolResult(ui.resBox, r.v, titleText, bodyHTML, r.passos, r.tags, false);
      });

      box.appendChild(ui.card);
    });

    // 13: Pináculos (4 fases com idades)
    (function () {
      var ui = createToolCard(
        "pin",
        "Pináculos — as 4 grandes fases da vida",
        "1º Pináculo = mês + dia · 2º = dia + ano · 3º = 1º + 2º · 4º = mês + ano (cada parte reduzida antes de somar). O 1º dura do nascimento até 36 − Caminho de Vida anos; os seguintes, 9 anos cada."
      );
      var fData = createFieldGroup("in-pin-data", "Data de nascimento", "date");
      ui.form.appendChild(fData.group);
      ui.form.appendChild(ui.errorEl);
      ui.form.appendChild(ui.btn);

      fData.input.addEventListener("input", function () {
        ui.clearError([fData.input]);
      });

      ui.form.addEventListener("submit", function (event) {
        event.preventDefault();
        var ds = fData.input.value;
        var p = dataPartes(ds);
        if (!p) {
          ui.showError("Informe uma data de nascimento válida para calcular.", fData.input);
          return;
        }
        ui.clearError([fData.input]);

        var cv = caminhoVida(ds);
        var m = reduzDataParte(p.mes).valor;
        var d = reduzDataParte(p.dia).valor;
        var a = reduzDataParte(somaDig(p.ano)).valor;
        var s1 = m + d;
        var s2 = d + a;
        var p1 = reduzir(s1, []);
        var p2 = reduzir(s2, []);
        var s3 = p1 + p2;
        var p3 = reduzir(s3, []);
        var s4 = m + a;
        var p4 = reduzir(s4, []);
        var fim1 = 36 - cv.valor;

        var linhas = [
          "Mês reduzido: " + m + " · Dia reduzido: " + d + " · Ano reduzido: " + a,
          "1º Pináculo: " + m + " + " + d + " = " + p1,
          "2º Pináculo: " + d + " + " + a + " = " + p2,
          "3º Pináculo: " + p1 + " + " + p2 + " = " + p3,
          "4º Pináculo: " + m + " + " + a + " = " + p4,
          "Caminho de Vida: " + cv.valor + " → 1º Pináculo até os " + fim1 + " anos"
        ];
        var corpo =
          "<p><b>1º Pináculo — " + p1 + "</b> (nascimento aos " + fim1 + " anos): " + INTERP[p1].x + "</p>" +
          "<p><b>2º Pináculo — " + p2 + "</b> (" + fim1 + " aos " + (fim1 + 9) + " anos): " + INTERP[p2].x + "</p>" +
          "<p><b>3º Pináculo — " + p3 + "</b> (" + (fim1 + 9) + " aos " + (fim1 + 18) + " anos) — o Pináculo principal, o auge: " + INTERP[p3].x + "</p>" +
          "<p><b>4º Pináculo — " + p4 + "</b> (dos " + (fim1 + 18) + " anos em diante): " + INTERP[p4].x + "</p>";

        var tags = detectarUnicos([s1, p1, s2, p2, s3, p3, s4, p4]);
        renderToolResult(
          ui.resBox,
          p1 + " · " + p2 + " · " + p3 + " · " + p4,
          "As quatro fases",
          corpo,
          linhas.join("\n"),
          tags,
          true
        );
      });

      box.appendChild(ui.card);
    })();

    // 14: Desafios (primeiro, segundo e principal)
    (function () {
      var ui = createToolCard(
        "des",
        "Desafios — primeiro, segundo e principal",
        "1º Desafio = |mês − dia| · 2º = |dia − ano| · Desafio Principal = |1º − 2º| (com mês, dia e ano reduzidos a um dígito). O Desafio não é castigo: é o músculo que a vida manda treinar."
      );
      var fData = createFieldGroup("in-des-data", "Data de nascimento", "date");
      ui.form.appendChild(fData.group);
      ui.form.appendChild(ui.errorEl);
      ui.form.appendChild(ui.btn);

      fData.input.addEventListener("input", function () {
        ui.clearError([fData.input]);
      });

      ui.form.addEventListener("submit", function (event) {
        event.preventDefault();
        var ds = fData.input.value;
        var p = dataPartes(ds);
        if (!p) {
          ui.showError("Informe uma data de nascimento válida para calcular.", fData.input);
          return;
        }
        ui.clearError([fData.input]);

        var m = reduzUmDigito(p.mes);
        var d = reduzUmDigito(p.dia);
        var a = reduzUmDigito(somaDig(p.ano));
        var d1 = Math.abs(m - d);
        var d2 = Math.abs(d - a);
        var dp = Math.abs(d1 - d2);

        var passos =
          "Mês reduzido: " + m + " · Dia reduzido: " + d + " · Ano reduzido: " + a + "\n" +
          "1º Desafio: |" + m + " − " + d + "| = " + d1 + "\n" +
          "2º Desafio: |" + d + " − " + a + "| = " + d2 + "\n" +
          "Desafio Principal: |" + d1 + " − " + d2 + "| = " + dp;
        var corpo =
          "<p><b>1º Desafio (" + d1 + ")</b> — atua com força na juventude: " + DESAFIO_TXT[d1] + "</p>" +
          "<p><b>2º Desafio (" + d2 + ")</b> — ganha força na vida adulta: " + DESAFIO_TXT[d2] + "</p>" +
          "<p><b>Desafio Principal (" + dp + ")</b> — o fio da vida inteira: " + DESAFIO_TXT[dp] + "</p>";

        renderToolResult(ui.resBox, d1 + " · " + d2 + " · " + dp, "Principal: " + dp, corpo, passos, [], true);
      });

      box.appendChild(ui.card);
    })();

    // 15: Compatibilidade entre duas pessoas
    (function () {
      var ui = createToolCard(
        "comp",
        "Compatibilidade entre duas pessoas",
        "Compara Caminho de Vida e Expressão das duas pessoas: onde a dupla soma e onde precisa de tradução."
      );

      var g1 = document.createElement("div");
      g1.className = "tool-person-group";
      var g1Title = document.createElement("p");
      g1Title.className = "tool-person-title";
      g1Title.textContent = "Pessoa 1";
      var fN1 = createFieldGroup("in-comp-n1", "Nome completo", "text", "Nome completo da Pessoa 1");
      var fD1 = createFieldGroup("in-comp-d1", "Data de nascimento", "date");
      g1.appendChild(g1Title);
      g1.appendChild(fN1.group);
      g1.appendChild(fD1.group);

      var g2 = document.createElement("div");
      g2.className = "tool-person-group";
      var g2Title = document.createElement("p");
      g2Title.className = "tool-person-title";
      g2Title.textContent = "Pessoa 2";
      var fN2 = createFieldGroup("in-comp-n2", "Nome completo", "text", "Nome completo da Pessoa 2");
      var fD2 = createFieldGroup("in-comp-d2", "Data de nascimento", "date");
      g2.appendChild(g2Title);
      g2.appendChild(fN2.group);
      g2.appendChild(fD2.group);

      var allInputs = [fN1.input, fD1.input, fN2.input, fD2.input];
      ui.form.appendChild(g1);
      ui.form.appendChild(g2);
      ui.form.appendChild(ui.errorEl);
      ui.form.appendChild(ui.btn);

      allInputs.forEach(function (inp) {
        inp.addEventListener("input", function () {
          ui.clearError(allInputs);
        });
      });

      ui.form.addEventListener("submit", function (event) {
        event.preventDefault();
        var cv1 = caminhoVida(fD1.input.value);
        var cv2 = caminhoVida(fD2.input.value);
        var e1 = nomeSoma(fN1.input.value, "todas");
        var e2 = nomeSoma(fN2.input.value, "todas");

        if (!e1.usados.length) {
          ui.showError("Informe o nome completo da Pessoa 1.", fN1.input);
          return;
        }
        if (!cv1) {
          ui.showError("Informe uma data de nascimento válida para a Pessoa 1.", fD1.input);
          return;
        }
        if (!e2.usados.length) {
          ui.showError("Informe o nome completo da Pessoa 2.", fN2.input);
          return;
        }
        if (!cv2) {
          ui.showError("Informe uma data de nascimento válida para a Pessoa 2.", fD2.input);
          return;
        }

        ui.clearError(allInputs);

        var ev1 = reduzir(e1.soma, []);
        var ev2 = reduzir(e2.soma, []);
        var passos =
          "Pessoa 1: Caminho de Vida " + cv1.valor + ", Expressão " + ev1 + "\n" +
          "Pessoa 2: Caminho de Vida " + cv2.valor + ", Expressão " + ev2;
        var corpo =
          "<p><b>Caminhos de Vida " + cv1.valor + " × " + cv2.valor + ":</b> " + compatTxt(cv1.valor, cv2.valor) + "</p>" +
          "<p><b>Expressões " + ev1 + " × " + ev2 + ":</b> " + compatTxt(ev1, ev2) + "</p>" +
          '<p class="tool-note">Compatibilidade numerológica mostra dinâmica, não sentença: relação boa é construída, número nenhum condena nem garante.</p>';

        var tags = detectarUnicos([cv1.valor, cv2.valor, ev1, ev2]);
        renderToolResult(ui.resBox, cv1.valor + " × " + cv2.valor, "Caminho de Vida", corpo, passos, tags, true);
      });

      box.appendChild(ui.card);
    })();

    // 16: Energia do Dia (botão sem entrada)
    (function () {
      var ui = createToolCard(
        "energia",
        "Energia do Dia — hoje",
        "A vibração universal de hoje (soma de todos os dígitos da data de hoje): o clima coletivo do dia, que colore o seu Dia Pessoal."
      );
      ui.btn.type = "button";
      ui.form.appendChild(ui.btn);

      ui.btn.addEventListener("click", function () {
        var h = new Date();
        var ds =
          h.getFullYear() + "-" +
          String(h.getMonth() + 1).padStart(2, "0") + "-" +
          String(h.getDate()).padStart(2, "0");
        var dataTool = NUMTOOLS.find(function (x) { return x.id === "dataq"; });
        var r = dataTool.fn(ds);
        var titulo = (INTERP[r.v] ? INTERP[r.v].t : "") + " · " + h.toLocaleDateString("pt-BR");
        renderToolResult(ui.resBox, r.v, titulo, interpHTML(r.v), r.passos, r.tags, false);
      });

      box.appendChild(ui.card);
    })();

    // 17: Conversor Pitagórica × Caldeia
    (function () {
      var ui = createToolCard(
        "conv",
        "Conversor Pitagórica × Caldeia",
        "Digite um nome ou palavra e compare os valores reduzidos nos dois sistemas. Na Caldeia (tradição babilônica), nenhuma letra vale 9 — número sagrado, reservado ao divino."
      );
      var fTxt = createFieldGroup("in-conv-txt", "Nome ou palavra", "text", "Ex.: Arcanum Astroflow");
      ui.form.appendChild(fTxt.group);
      ui.form.appendChild(ui.errorEl);
      ui.form.appendChild(ui.btn);

      fTxt.input.addEventListener("input", function () {
        ui.clearError([fTxt.input]);
      });

      ui.form.addEventListener("submit", function (event) {
        event.preventDefault();
        var txt = limpa(fTxt.input.value);
        if (!txt.replace(/[^A-Z]/g, "")) {
          ui.showError("Digite um nome ou palavra com letras para converter.", fTxt.input);
          return;
        }
        ui.clearError([fTxt.input]);

        var linhasP = [];
        var linhasC = [];
        var sp = 0;
        var sc = 0;
        txt.split("").forEach(function (ch) {
          if (PIT[ch]) {
            sp += PIT[ch];
            linhasP.push(ch + "=" + PIT[ch]);
          }
          if (CAL[ch]) {
            sc += CAL[ch];
            linhasC.push(ch + "=" + CAL[ch]);
          }
        });

        var vp = reduzir(sp, []);
        var vc = reduzir(sc, []);
        var passos =
          "Pitagórica: " + linhasP.join(" + ") + " = " + sp + " → " + vp + "\n" +
          "Caldeia: " + linhasC.join(" + ") + " = " + sc + " → " + vc;
        var corpo =
          "<p><b>Pitagórica (" + vp + " — " + INTERP[vp].t + "):</b> " + INTERP[vp].x + "</p>" +
          "<p><b>Caldeia (" + vc + " — " + INTERP[vc].t + "):</b> " + INTERP[vc].x + "</p>" +
          '<p class="tool-note">Na tradição caldeia, o total composto antes da redução (' + sc + ') também guarda imagens simbólicas próprias — a "fala" da vibração.</p>';

        var tags = detectarUnicos([sp, vp, sc, vc]);
        renderToolResult(ui.resBox, vp + " × " + vc, "Totais reduzidos (Pitagórica × Caldeia)", corpo, passos, tags, true);
      });

      box.appendChild(ui.card);
    })();
  }

  function buildReferencia() {
    var tabEl = document.getElementById("tab-letras");
    if (tabEl) {
      var letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
      var html = "<thead><tr><th>Letra</th>" + letras.map(function (l) {
        return '<th scope="col">' + l + "</th>";
      }).join("") + "</tr></thead>";
      html += "<tbody>";
      html += "<tr><td>Pitagórica</td>" + letras.map(function (l) {
        return "<td>" + PIT[l] + "</td>";
      }).join("") + "</tr>";
      html += "<tr><td>Caldeia</td>" + letras.map(function (l) {
        return "<td>" + CAL[l] + "</td>";
      }).join("") + "</tr>";
      html += "</tbody>";
      tabEl.innerHTML = html;
    }

    var resumoEl = document.getElementById("num-resumo");
    if (resumoEl) {
      var ordem = [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 22, 33];
      resumoEl.innerHTML = "";
      ordem.forEach(function (k) {
        var card = document.createElement("article");
        card.className = "ref-card";

        if (MESTRES.includes(k)) {
          var badge = document.createElement("span");
          badge.className = "tag gold";
          badge.textContent = "Número Mestre";
          card.appendChild(badge);
        }

        var h4 = document.createElement("h4");
        h4.className = "ref-card-title";
        h4.textContent = k + " — " + INTERP[k].t;

        var p = document.createElement("p");
        p.className = "ref-card-text";
        p.textContent = INTERP[k].x;

        card.appendChild(h4);
        card.appendChild(p);
        resumoEl.appendChild(card);
      });
    }

    var dividasEl = document.getElementById("num-dividas");
    if (dividasEl) {
      dividasEl.innerHTML = "";
      NUM_DIVIDAS_INFO.forEach(function (item) {
        var card = document.createElement("article");
        card.className = "ref-card";

        var badge = document.createElement("span");
        badge.className = "tag red";
        badge.textContent = "Dívida Cármica " + item.num;

        var h4 = document.createElement("h4");
        h4.className = "ref-card-title";
        h4.textContent = item.titulo;

        var p = document.createElement("p");
        p.className = "ref-card-text";
        p.textContent = item.texto;

        card.appendChild(badge);
        card.appendChild(h4);
        card.appendChild(p);
        dividasEl.appendChild(card);
      });
    }
  }

  function initTabGroups() {
    var tabLists = Array.prototype.slice.call(document.querySelectorAll('[role="tablist"]'));
    tabLists.forEach(function (tablist) {
      var buttons = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));
      var panels = buttons
        .map(function (btn) {
          var id = btn.getAttribute("aria-controls");
          return id ? document.getElementById(id) : null;
        })
        .filter(Boolean);

      if (buttons.length && panels.length) {
        initTabs(buttons, panels);
      }
    });
  }

  function initNumerologia() {
    buildNumTools();
    buildReferencia();
  }

  /* =========================================================
     ASTROLOGIA — MOTOR E FERRAMENTAS (JORNAL ARCANUM ASTROFLOW)
     ========================================================= */

  var SIGNOS = [
    "Áries", "Touro", "Gêmeos", "Câncer", "Leão", "Virgem",
    "Libra", "Escorpião", "Sagitário", "Capricórnio", "Aquário", "Peixes"
  ];
  var SIG_GLY = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];
  var SIG_ELEM = [
    "Fogo", "Terra", "Ar", "Água",
    "Fogo", "Terra", "Ar", "Água",
    "Fogo", "Terra", "Ar", "Água"
  ];
  var SIG_TXT = [
    "impulso, coragem e começo — regido por Marte",
    "sentidos, constância e valor — regido por Vênus",
    "mente, palavra e movimento — regido por Mercúrio",
    "emoção, memória e lar — regido pela Lua",
    "brilho, coração e criação — regido pelo Sol",
    "método, corpo e serviço — regido por Mercúrio",
    "relação, beleza e justiça — regido por Vênus",
    "profundidade, poder e transformação — regido por Plutão (tradição: Marte)",
    "fé, viagem e filosofia — regido por Júpiter",
    "obra, tempo e ambição — regido por Saturno",
    "futuro, grupo e originalidade — regido por Urano (tradição: Saturno)",
    "sonho, compaixão e transcendência — regido por Netuno (tradição: Júpiter)"
  ];

  function signoSolarDe(dia, mes) {
    var tab = [
      [1, 19, 9], [2, 18, 10], [3, 20, 11], [4, 19, 0],
      [5, 20, 1], [6, 20, 2], [7, 22, 3], [8, 22, 4],
      [9, 22, 5], [10, 22, 6], [11, 21, 7], [12, 21, 8]
    ];
    for (var i = 0; i < tab.length; i++) {
      var item = tab[i];
      if (mes === item[0]) {
        return dia <= item[1] ? item[2] : (item[2] + 1) % 12;
      }
    }
    return 0;
  }

  function jd(date) {
    return date.getTime() / 86400000 + 2440587.5;
  }

  function norm360(x) {
    x %= 360;
    return x < 0 ? x + 360 : x;
  }

  function lonSol(date) {
    var n = jd(date) - 2451545.0;
    var L = norm360(280.460 + 0.9856474 * n);
    var g = ((357.528 + 0.9856003 * n) * Math.PI) / 180;
    return norm360(L + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g));
  }

  function lonLua(date) {
    var n = jd(date) - 2451545.0;
    return norm360(
      218.316 +
        13.176396 * n +
        6.289 * Math.sin((norm360(134.963 + 13.064993 * n) * Math.PI) / 180)
    );
  }

  function lonPlaneta(date, base, vel) {
    return norm360(base + vel * (jd(date) - 2451545.0));
  }

  var PLAN_BASE = {
    "Mercúrio": [252.25, 4.09233],
    "Vênus": [181.98, 1.60213],
    Marte: [355.45, 0.52402],
    "Júpiter": [34.40, 0.08309],
    Saturno: [49.95, 0.03337],
    Urano: [313.23, 0.01170],
    Netuno: [304.88, 0.00602],
    "Plutão": [238.93, 0.00396]
  };

  function signoDe(lon) {
    return Math.floor(norm360(lon) / 30) % 12;
  }

  function grauNoSigno(lon) {
    return (norm360(lon) % 30).toFixed(1);
  }

  function faseLua(date) {
    var syn = 29.530588853;
    var ref = Date.UTC(2000, 0, 6, 18, 14) / 86400000;
    var age = (date.getTime() / 86400000 - ref) % syn;
    if (age < 0) age += syn;
    var ilum = (1 - Math.cos((2 * Math.PI * age) / syn)) / 2;
    var nome, txt;
    if (age < 1.85) {
      nome = "Lua Nova";
      txt = "Plantio e intenção: o céu está escuro e a semente se escreve por dentro. Escreva o que quer iniciar e guarde — não anuncie ainda.";
    } else if (age < 7.38) {
      nome = "Lua Crescente";
      txt = "Impulso e construção: a luz cresce e pede ação constante. Ajuste a rota sem abandonar o plantio.";
    } else if (age < 14.77) {
      nome = "Lua Quarto Crescente → Gibosa";
      txt = "Ajuste e esforço: atritos mostram onde fortalecer a estrutura antes da colheita.";
    } else if (age < 16.61) {
      nome = "Lua Cheia";
      txt = "Colheita e revelação: tudo fica visível — relações, resultados e o que estava escondido. Celebre e veja com clareza; não decida no auge da emoção.";
    } else if (age < 22.15) {
      nome = "Lua Minguante Gibosa → Quarto Minguante";
      txt = "Partilha e revisão: ensine o que aprendeu, organize, perdoe e comece a soltar.";
    } else {
      nome = "Lua Minguante";
      txt = "Recolhimento e limpeza: feche ciclos, descanse, limpe a casa e a agenda. O novo ciclo pede espaço.";
    }
    return { age: age.toFixed(1), ilum: Math.round(ilum * 100), nome: nome, txt: txt };
  }

  function luaVazia(date) {
    // Aproximação didática: últimas ~6h antes da troca de signo (> 27.5°)
    var lon = lonLua(date);
    var dentro = norm360(lon) % 30;
    var vazia = dentro > 27.5;
    return {
      vazia: vazia,
      txt: vazia
        ? "Pelo cálculo aproximado, a Lua está no fim de " +
          SIGNOS[signoDe(lon)] +
          ', em zona de Lua vazia (fora de curso): evite assinar, comprar o importante e começar o que precisa "pegar". Use para rotina, descanso e terminar o que já existe.'
        : "Pelo cálculo aproximado, a Lua segue em curso em " +
          SIGNOS[signoDe(lon)] +
          " — período normal para iniciar, assinar e decidir."
    };
  }

  function parseHoraStr(horaStr) {
    var parts = (horaStr || "12:00").split(":");
    var h = Number(parts[0]);
    var mi = Number(parts[1]);
    return {
      h: parts[0] !== "" && !isNaN(h) && h >= 0 && h <= 23 ? h : 12,
      mi: parts[1] !== "" && !isNaN(mi) && mi >= 0 && mi <= 59 ? mi : 0
    };
  }

  function ascendente(date, horaStr, lat) {
    var hm = parseHoraStr(horaStr);
    var local = new Date(date.getTime());
    local.setHours(hm.h, hm.mi, 0, 0);
    // Tempo sideral local aproximado (fuso -3 / lon -46.6 como referência)
    var n = jd(local) - 2451545.0;
    var gmst = norm360(280.46061837 + 360.98564736629 * n);
    var lonObs = -46.6;
    var lst = norm360(gmst + lonObs);
    var eps = (23.439 * Math.PI) / 180;
    var lstR = (lst * Math.PI) / 180;
    var latVal = typeof lat === "number" && !isNaN(lat) ? lat : -23.5;
    var latR = (latVal * Math.PI) / 180;
    var asc =
      (Math.atan2(
        Math.cos(lstR),
        -(Math.sin(lstR) * Math.cos(eps) + Math.tan(latR) * Math.sin(eps))
      ) *
        180) /
      Math.PI;
    asc = norm360(asc + 180);
    return signoDe(asc);
  }

  function meioCeu(date, horaStr) {
    var hm = parseHoraStr(horaStr);
    var d = new Date(date.getTime());
    d.setHours(hm.h, hm.mi, 0, 0);
    var n = jd(d) - 2451545.0;
    var lst = norm360(280.46061837 + 360.98564736629 * n - 46.6);
    return signoDe(lst);
  }

  var TAROT = [
    "O Louco", "O Mago", "A Sacerdotisa", "A Imperatriz", "O Imperador",
    "O Hierofante", "Os Enamorados", "O Carro", "A Justiça", "O Eremita",
    "A Roda da Fortuna", "A Força", "O Enforcado", "A Morte", "A Temperança",
    "O Diabo", "A Torre", "A Estrela", "A Lua", "O Sol", "O Julgamento", "O Mundo"
  ];
  var TAROT_TXT = [
    "começo leve e coragem de saltar",
    "vontade, recurso e mão na massa",
    "intuição e mistério — escute o silêncio",
    "criação, prazer e abundância",
    "estrutura, ordem e autoridade",
    "tradição, ensino e compromisso",
    "escolha do coração e encontro",
    "direção, vitória e movimento",
    "verdade, equilíbrio e consequência",
    "recolhimento e luz própria",
    "virada do destino — a roda gira",
    "domínio suave da própria força",
    "pausa, entrega e outro ângulo",
    "fim de ciclo e renascimento",
    "medida, mistura e cura",
    "apego, desejo e sombra à mostra",
    "ruptura que liberta",
    "esperança, fé e cura",
    "sonhos, medos e intuição",
    "clareza, alegria e vitalidade",
    "chamado e despertar",
    "integração e conquista"
  ];

  function seedDia(date) {
    return date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();
  }

  function cartaDoDia(date) {
    var i = seedDia(date) % 22;
    return { n: i, nome: TAROT[i], txt: TAROT_TXT[i] };
  }

  var PEDRAS = {
    1: ["Granada", "vitalidade e coragem para o recomeço do ano"],
    2: ["Ametista", "paz, intuição e sono tranquilo"],
    3: ["Água-marinha", "calma e palavra clara"],
    4: ["Diamante (ou quartzo branco)", "clareza e força de vontade"],
    5: ["Esmeralda", "coração, amor e cura"],
    6: ["Pérola / Pedra da Lua", "sensibilidade e ciclos femininos"],
    7: ["Turquesa", "proteção de viajantes e palavra verdadeira"],
    8: ["Rubi", "paixão, coragem e energia vital"],
    9: ["Safira", "sabedoria e foco mental"],
    10: ["Opala", "criatividade e transformação"],
    11: ["Topázio / Citrino", "abundância e confiança"],
    12: ["Turquesa / Tanzanita", "proteção e espiritualidade"]
  };

  var HORO_TEMAS = [
    "Amor", "Trabalho", "Dinheiro", "Saúde",
    "Família", "Estudos", "Viagens", "Espiritualidade"
  ];

  function horoscopo(signoIdx, periodo, date) {
    var s =
      seedDia(date) +
      signoIdx * 7 +
      (periodo === "semana" ? 31 : periodo === "mes" ? 77 : 0);
    var rnd = function (n) {
      var x = Math.sin(s * n + signoIdx) * 10000;
      return x - Math.floor(x);
    };
    var temas = [0, 1, 2].map(function (i) {
      return HORO_TEMAS[Math.floor(rnd(i + 3) * HORO_TEMAS.length)];
    });
    var lua = faseLua(date);
    var base = [
      "O céu favorece quem age com o coração de " + SIGNOS[signoIdx] + ": " + SIG_TXT[signoIdx] + ".",
      "Com a " + lua.nome + " em curso, o período pede o ritmo da Lua: " + lua.txt.split(":")[0].toLowerCase() + ".",
      "Assuntos em evidência: " + temas.join(", ").toLowerCase() + ".",
      "Conselho do período: use sua força (" + SIG_ELEM[signoIdx] + ") sem cair na sombra do signo — pressa, teimosia ou dispersão cobram caro agora."
    ];
    return base.join(" ");
  }

  var CHINES = [
    "Rato", "Boi", "Tigre", "Coelho", "Dragão", "Serpente",
    "Cavalo", "Cabra", "Macaco", "Galo", "Cão", "Porco"
  ];
  var CHINES_TXT = {
    Rato: "inteligência rápida, recurso e charme — prospera em qualquer terreno",
    Boi: "trabalho, paciência e lealdade — constrói devagar e fica",
    Tigre: "coragem, magnetismo e independência — nasceu para liderar",
    Coelho: "gentileza, diplomacia e bom gosto — vence pela harmonia",
    "Dragão": "força, sorte e presença — o signo imperial do zodíaco chinês",
    Serpente: "intuição, elegância e mistério — observa tudo antes de agir",
    Cavalo: "liberdade, energia e franqueza — precisa de espaço para correr",
    Cabra: "arte, sensibilidade e compaixão — coração generoso",
    Macaco: "astúcia, humor e invenção — resolve o impossível brincando",
    Galo: "observação, ordem e franqueza — olho de águia para detalhes",
    "Cão": "lealdade, justiça e proteção — o amigo mais fiel do zodíaco",
    Porco: "generosidade, prazer e honestidade — sorte construída com bondade"
  };

  function escapeHTML(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function parseIsoToNoonDate(ds) {
    var p = dataPartes(ds);
    if (!p) return null;
    var dt = new Date(p.ano, p.mes - 1, p.dia, 12, 0, 0, 0);
    dt.setFullYear(p.ano);
    return { p: p, date: dt };
  }

  function createSelectGroup(id, labelText, options, selectedValue) {
    var group = document.createElement("div");
    group.className = "field-group";

    var label = document.createElement("label");
    label.className = "field-label";
    label.setAttribute("for", id);
    label.textContent = labelText;

    var select = document.createElement("select");
    select.id = id;
    select.name = id;
    select.className = "select-input";

    options.forEach(function (opt) {
      var option = document.createElement("option");
      option.value = String(opt.value);
      option.textContent = opt.label;
      if (selectedValue !== undefined && String(opt.value) === String(selectedValue)) {
        option.selected = true;
      }
      select.appendChild(option);
    });

    group.appendChild(label);
    group.appendChild(select);
    return { group: group, input: select };
  }

  function createNumberGroup(id, labelText, opts) {
    var field = createFieldGroup(id, labelText, "number", opts && opts.placeholder ? opts.placeholder : "");
    if (opts) {
      if (opts.step !== undefined) field.input.step = String(opts.step);
      if (opts.min !== undefined) field.input.min = String(opts.min);
      if (opts.max !== undefined) field.input.max = String(opts.max);
      if (opts.value !== undefined) field.input.value = String(opts.value);
    }
    return field;
  }

  function createFieldRow(children) {
    var row = document.createElement("div");
    row.className = "tool-row";
    children.forEach(function (child) {
      row.appendChild(child);
    });
    return row;
  }

  function bindClearOnInput(ui, inputs) {
    inputs.forEach(function (inp) {
      inp.addEventListener("input", function () {
        ui.clearError(inputs);
      });
      inp.addEventListener("change", function () {
        ui.clearError(inputs);
      });
    });
  }

  function renderCeuDeHoje() {
    var box = document.getElementById("astro-hoje");
    if (!box) return;
    var hoje = new Date();
    var fl = faseLua(hoje);
    var carta = cartaDoDia(hoje);
    var solH = signoDe(lonSol(hoje));
    var luaH = signoDe(lonLua(hoje));

    var items = [
      { v: SIG_GLY[solH] + " " + SIGNOS[solH], l: "Sol de hoje" },
      { v: fl.nome, l: "Lua — " + fl.ilum + "% iluminada · " + fl.age + " dias" },
      { v: SIG_GLY[luaH] + " " + SIGNOS[luaH], l: "Lua de hoje" },
      { v: carta.nome, l: "Carta do dia (Tarot)" }
    ];

    box.innerHTML = "";
    items.forEach(function (item) {
      var kpi = document.createElement("div");
      kpi.className = "astro-kpi";

      var val = document.createElement("div");
      val.className = "astro-kpi-val";
      val.textContent = item.v;

      var lbl = document.createElement("div");
      lbl.className = "astro-kpi-label";
      lbl.textContent = item.l;

      kpi.appendChild(val);
      kpi.appendChild(lbl);
      box.appendChild(kpi);
    });
  }

  function mapaAstral(ui, inputs) {
    var parsed = parseIsoToNoonDate(inputs.data.value);
    if (!parsed) {
      ui.showError("Informe uma data de nascimento válida para calcular.", inputs.data);
      return;
    }

    var rawLat = inputs.lat.value.trim();
    var lat = -23.5;
    if (rawLat !== "") {
      lat = parseFloat(rawLat);
      if (isNaN(lat) || lat < -89 || lat > 89) {
        ui.showError("Informe uma latitude válida entre -89 e 89.", inputs.lat);
        return;
      }
    }

    var hora = inputs.hora.value || "12:00";
    var cid = inputs.cidade.value.trim();
    ui.clearError([inputs.data, inputs.hora, inputs.cidade, inputs.lat]);

    var nasc = parsed.date;
    var asc = ascendente(nasc, hora, lat);
    var mc = meioCeu(nasc, hora);
    var pos = { Sol: lonSol(nasc), Lua: lonLua(nasc) };
    Object.keys(PLAN_BASE).forEach(function (p) {
      pos[p] = lonPlaneta(nasc, PLAN_BASE[p][0], PLAN_BASE[p][1]);
    });
    pos["Quíron"] = lonPlaneta(nasc, 200, 0.0078);
    var nodoN = norm360(125.04 - 0.0529538 * (jd(nasc) - 2451545.0));
    pos["Nodo Norte"] = nodoN;
    pos["Nodo Sul"] = norm360(nodoN + 180);
    pos["Lilith"] = norm360(nodoN * 0.9 + 40);

    var casaDe = function (lon) {
      return ((signoDe(lon) - asc + 12) % 12) + 1;
    };

    var ordem = [
      "Sol", "Lua", "Mercúrio", "Vênus", "Marte", "Júpiter", "Saturno",
      "Urano", "Netuno", "Plutão", "Nodo Norte", "Nodo Sul", "Quíron", "Lilith"
    ];
    var linhas = ordem
      .map(function (p) {
        var s = signoDe(pos[p]);
        return (
          "<tr><td><b>" + p + "</b></td><td>" +
          SIG_GLY[s] + " " + SIGNOS[s] + " " + grauNoSigno(pos[p]) +
          "°</td><td>Casa " + casaDe(pos[p]) + "</td></tr>"
        );
      })
      .join("");

    var cont = { Fogo: 0, Terra: 0, Ar: 0, "Água": 0 };
    ["Sol", "Lua", "Mercúrio", "Vênus", "Marte", "Júpiter", "Saturno"].forEach(function (p) {
      cont[SIG_ELEM[signoDe(pos[p])]]++;
    });
    var pred = Object.keys(cont).sort(function (x, y) {
      return cont[y] - cont[x];
    })[0];

    var PLAN_TXT = {
      Sol: "sua identidade e vitalidade",
      Lua: "suas emoções e necessidades",
      "Mercúrio": "sua mente e palavra",
      "Vênus": "seu amor e valores",
      Marte: "seu desejo e ação",
      "Júpiter": "sua fé e expansão",
      Saturno: "seu tempo, limites e obra",
      Urano: "sua liberdade e rupturas",
      Netuno: "seus sonhos e fé",
      "Plutão": "seu poder e transformações"
    };
    var elemConselho = {
      Fogo: "A vida pede ação, fé e movimento — cuidado com o incêndio sem direção.",
      Terra: "A vida pede construção, corpo e constância — cuidado com a rigidez.",
      Ar: "A vida pede ideia, palavra e troca — cuidado com viver só na cabeça.",
      "Água": "A vida pede sentimento, memória e vínculo — cuidado com se afogar no que sente."
    };

    var destaques = ["Sol", "Lua", "Vênus", "Marte"]
      .map(function (p) {
        var s = signoDe(pos[p]);
        return (
          "<p><b>" + p + " em " + SIGNOS[s] + "</b> (Casa " + casaDe(pos[p]) + "): " +
          PLAN_TXT[p] + " ganham o tom de " + SIGNOS[s] + " — " + SIG_TXT[s] + ".</p>"
        );
      })
      .join("");

    var nodoS = pos["Nodo Sul"];
    var corpo =
      "<p><b>Ascendente em " + SIGNOS[asc] + "</b> — a porta do mapa: seu corpo, seu jeito de começar e a lente da vida inteira. " +
      "<b>Meio do Céu em " + SIGNOS[mc] + "</b> — carreira e vocação: reputação construída com o tom de " + SIGNOS[mc] + ".</p>" +
      destaques +
      "<p><b>Nodo Norte em " + SIGNOS[signoDe(nodoN)] + "</b> (Casa " + casaDe(nodoN) + "): a direção de crescimento desta vida — a missão pede o tom de " + SIGNOS[signoDe(nodoN)] + ". " +
      "<b>Nodo Sul em " + SIGNOS[signoDe(nodoS)] + "</b>: a zona de conforto conhecida, talento antigo que não deve virar morada.</p>" +
      "<p><b>Quíron em " + SIGNOS[signoDe(pos["Quíron"])] + "</b>: a ferida que ensina — onde dói, você vira remédio para os outros. " +
      "<b>Lilith em " + SIGNOS[signoDe(pos["Lilith"])] + "</b>: o lado sombra e indomável — desejo, raiva e autonomia que pedem voz, não repressão.</p>" +
      "<p><b>Elemento predominante: " + pred + "</b> (" +
      Object.keys(cont)
        .map(function (k) { return k + " " + cont[k]; })
        .join(" · ") +
      "). " + elemConselho[pred] + "</p>" +
      (cid ? '<p class="tool-note">Nascimento em ' + escapeHTML(cid) + " — latitude usada no cálculo: " + lat + "°.</p>" : "") +
      '<div class="num-table-wrap astro-table-wrap"><table class="astro-table" aria-label="Posições planetárias e casas do mapa astral">' +
      '<thead><tr><th scope="col">Ponto</th><th scope="col">Posição</th><th scope="col">Casa</th></tr></thead>' +
      "<tbody>" + linhas + "</tbody></table></div>" +
      '<p class="tool-note">Casas pelo sistema de casas inteiras (tradição helenística). Posições por efeméride simplificada: signo e casa confiáveis para leitura; o grau é aproximado.</p>';

    renderToolResult(
      ui.resBox,
      SIG_GLY[asc] + " " + SIGNOS[asc],
      "Mapa astral — Ascendente em " + SIGNOS[asc],
      corpo,
      "",
      [],
      true,
      "Sol em " + SIGNOS[signoDe(pos.Sol)] + " · Lua em " + SIGNOS[signoDe(pos.Lua)]
    );
  }

  function calcSignos(ui, inputs) {
    var parsed = parseIsoToNoonDate(inputs.data.value);
    if (!parsed) {
      ui.showError("Informe uma data de nascimento válida para calcular.", inputs.data);
      return;
    }
    var rawLat = inputs.lat.value.trim();
    var lat = -23.5;
    if (rawLat !== "") {
      lat = parseFloat(rawLat);
      if (isNaN(lat) || lat < -89 || lat > 89) {
        ui.showError("Informe uma latitude válida entre -89 e 89.", inputs.lat);
        return;
      }
    }
    var hora = inputs.hora.value || "12:00";
    ui.clearError([inputs.data, inputs.hora, inputs.lat]);

    var sol = signoSolarDe(parsed.p.dia, parsed.p.mes);
    var lua = signoDe(lonLua(parsed.date));
    var asc = ascendente(parsed.date, hora, lat);
    var corpo =
      "<p><b>☉ Sol em " + SIGNOS[sol] + ":</b> sua essência — " + SIG_TXT[sol] + '. É o signo que você "é" quando está inteiro.</p>' +
      "<p><b>☽ Lua em " + SIGNOS[lua] + ":</b> seu mundo emocional — necessidades, memória e o que te dá segurança ganham o tom de " + SIGNOS[lua] + ".</p>" +
      "<p><b>↑ Ascendente em " + SIGNOS[asc] + ":</b> sua porta de entrada — corpo, presença e o jeito de começar tudo carregam " + SIGNOS[asc] + ". Os outros encontram este signo antes de conhecer o seu Sol.</p>";

    renderToolResult(
      ui.resBox,
      SIG_GLY[sol] + " " + SIGNOS[sol],
      "Seu trio fundamental",
      corpo,
      "",
      [],
      true,
      "Sol · Lua em " + SIGNOS[lua] + " · Ascendente em " + SIGNOS[asc]
    );
  }

  function calcHoro(ui, inputs) {
    var s = Number(inputs.signo.value);
    var per = inputs.periodo.value;
    var nome = {
      dia: "Horóscopo de hoje",
      semana: "Horóscopo da semana",
      mes: "Horóscopo do mês"
    }[per] || "Horóscopo";
    var corpo = "<p>" + horoscopo(s, per, new Date()) + "</p>";
    renderToolResult(
      ui.resBox,
      SIG_GLY[s] + " " + SIGNOS[s],
      nome + " — " + SIGNOS[s],
      corpo,
      "",
      ['<span class="tag gold">Elemento ' + SIG_ELEM[s] + "</span>"],
      true
    );
  }

  function calcTrans(ui, inputs) {
    var parsed = parseIsoToNoonDate(inputs.data.value);
    if (!parsed) {
      ui.showError("Informe uma data de nascimento válida para calcular.", inputs.data);
      return;
    }
    var hora = inputs.hora.value || "12:00";
    ui.clearError([inputs.data, inputs.hora]);

    var nasc = parsed.date;
    var hoje = new Date();
    var nat = { Sol: lonSol(nasc), Lua: lonLua(nasc) };
    var asc = ascendente(nasc, hora, -23.5);
    nat["Ascendente"] = asc * 30 + 15;

    var atu = {
      Sol: lonSol(hoje),
      Lua: lonLua(hoje),
      "Mercúrio": lonPlaneta(hoje, PLAN_BASE["Mercúrio"][0], PLAN_BASE["Mercúrio"][1]),
      "Vênus": lonPlaneta(hoje, PLAN_BASE["Vênus"][0], PLAN_BASE["Vênus"][1]),
      Marte: lonPlaneta(hoje, PLAN_BASE.Marte[0], PLAN_BASE.Marte[1]),
      "Júpiter": lonPlaneta(hoje, PLAN_BASE["Júpiter"][0], PLAN_BASE["Júpiter"][1]),
      Saturno: lonPlaneta(hoje, PLAN_BASE.Saturno[0], PLAN_BASE.Saturno[1])
    };

    var achados = [];
    Object.keys(atu).forEach(function (p) {
      Object.keys(nat).forEach(function (q) {
        var dif = Math.abs(norm360(atu[p] - nat[q]));
        if (dif > 180) dif = 360 - dif;
        if (dif < 6) {
          achados.push(
            "<p><b>" + p + " de hoje em conjunção com seu " + q + " natal</b> (" +
            SIGNOS[signoDe(atu[p])] + "): ativação direta — o tema de " + p + " toca o seu " + q +
            " e pede atenção consciente nestes dias.</p>"
          );
        } else if (Math.abs(dif - 180) < 6) {
          achados.push(
            "<p><b>" + p + " de hoje em oposição ao seu " + q + " natal</b>: tensão produtiva — algo (ou alguém) espelha o seu " +
            q + " e pede equilíbrio, não guerra.</p>"
          );
        }
      });
    });

    var corpo =
      (achados.length
        ? achados.join("")
        : "<p>Nenhuma conjunção ou oposição estreita hoje sobre Sol, Lua e Ascendente — dia de céu livre para esses pontos: bom para tocar a rotina e os seus próprios planos, sem interferência forte do trânsito rápido.</p>") +
      '<p class="tool-note">Hoje: Sol em ' + SIGNOS[signoDe(atu.Sol)] +
      ", Lua em " + SIGNOS[signoDe(atu.Lua)] +
      ", Marte em " + SIGNOS[signoDe(atu.Marte)] +
      ", Júpiter em " + SIGNOS[signoDe(atu["Júpiter"])] +
      ", Saturno em " + SIGNOS[signoDe(atu.Saturno)] + ".</p>";

    renderToolResult(ui.resBox, "☉ ☽ ♄", "Trânsitos de hoje sobre o seu mapa", corpo, "", [], true);
  }

  function calcRevSol(ui, inputs) {
    var parsed = parseIsoToNoonDate(inputs.data.value);
    if (!parsed) {
      ui.showError("Informe uma data de nascimento válida para calcular.", inputs.data);
      return;
    }
    ui.clearError([inputs.data]);

    var hoje = new Date();
    var aniv = new Date(hoje.getFullYear(), parsed.p.mes - 1, parsed.p.dia, 12, 0, 0, 0);
    if (aniv < hoje && hoje - aniv > 86400000 * 300) {
      aniv = new Date(hoje.getFullYear() + 1, parsed.p.mes - 1, parsed.p.dia, 12, 0, 0, 0);
    }

    var solR = signoDe(lonSol(aniv));
    var luaR = signoDe(lonLua(aniv));
    var ascR = ascendente(aniv, "12:00", -23.5);
    var anivStr = aniv.toLocaleDateString("pt-BR");

    var corpo =
      "<p>Seu ano novo pessoal começa no aniversário de <b>" + anivStr + "</b>.</p>" +
      "<p><b>Sol da revolução em " + SIGNOS[solR] + ":</b> o tema central do ano ganha o tom de " + SIGNOS[solR] + " — " + SIG_TXT[solR] + ".</p>" +
      "<p><b>Lua da revolução em " + SIGNOS[luaR] + ":</b> o clima emocional e a vida doméstica do ano passam por " + SIGNOS[luaR] + ".</p>" +
      "<p><b>Ascendente do ano em " + SIGNOS[ascR] + ":</b> a área da vida que sobe ao palco é a casa do seu mapa natal onde cai " + SIGNOS[ascR] + " — ali o ano acontece de verdade.</p>" +
      '<p class="tool-note">Leitura completa da revolução pede o mapa inteiro do retorno; aqui você tem o trio que resume o ano.</p>';

    renderToolResult(
      ui.resBox,
      SIG_GLY[solR] + " " + SIGNOS[solR],
      "Revolução Solar",
      corpo,
      "",
      [],
      true,
      "Ano pessoal a partir de " + anivStr
    );
  }

  function calcRetro(ui) {
    var hoje = new Date();
    var ano = hoje.getFullYear();
    // Períodos aproximados de Mercúrio retrógrado (tabela pública 2025–2026)
    var MERC = {
      2025: [
        ["15 de março", "7 de abril"],
        ["18 de julho", "11 de agosto"],
        ["9 de novembro", "29 de novembro"]
      ],
      2026: [
        ["26 de fevereiro", "20 de março"],
        ["29 de junho", "23 de julho"],
        ["24 de outubro", "13 de novembro"]
      ]
    };
    var lista = MERC[ano] || null;
    var tags = lista
      ? lista.map(function (p) {
          return '<span class="tag blue">Mercúrio retrógrado: ' + p[0] + " a " + p[1] + " de " + ano + "</span>";
        })
      : [];

    var nota = lista
      ? '<p class="tool-note">Datas de Mercúrio: períodos de referência de ' + ano + " (as datas de referência vão até 2026); a sombra pré e pós-retrógrada estende o efeito por cerca de duas semanas de cada lado.</p>"
      : '<p class="tool-note">As datas de referência de Mercúrio retrógrado nesta tabela vão até 2026 (2025 e 2026); não há datas cadastradas para ' + ano + ". A sombra pré e pós-retrógrada estende o efeito por cerca de duas semanas de cada lado.</p>";

    var corpo =
      "<p><b>Mercúrio retrógrado</b> (3–4 vezes por ano, ~3 semanas): revisão de palavra, contratos, viagens e aparelhos. A tradição manda reler, renegociar e recuperar — não é proibição de viver: é convite a revisar antes de assinar.</p>" +
      "<p><b>Vênus retrógrada</b> (a cada ~18 meses): amor e dinheiro em revisão — voltam temas (e às vezes pessoas) do passado para fechar ou recomeçar com consciência.</p>" +
      "<p><b>Marte retrógrado</b> (a cada ~2 anos): energia e desejo em marcha lenta — estratégia vence força; evite guerra por impulso.</p>" +
      "<p><b>Júpiter, Saturno, Urano, Netuno e Plutão</b> passam meses retrógrados todo ano: são revisões lentas e coletivas — fé e expansão (Júpiter), estrutura e dever (Saturno), liberdade (Urano), sonhos (Netuno) e poder (Plutão).</p>" +
      nota;

    renderToolResult(ui.resBox, "☿ ℞", "Retrógrados", corpo, "", tags, true);
  }

  function calcEcli(ui) {
    var corpo =
      "<p><b>Como funcionam:</b> eclipses acontecem em pares (solar na Lua Nova, lunar na Lua Cheia) junto aos Nodos Lunares, em temporadas de cerca de 6 meses por eixo de signos. Em 2025–2026 o eixo ativo é <b>Virgem–Peixes</b> (com a transição para Leão–Aquário a partir de 2026): eclipses mexem com saúde, rotina e serviço (Virgem) de um lado, e fé, entrega e transcendência (Peixes) do outro.</p>" +
      "<p><b>Eclipse solar:</b> começo forçado — uma porta se fecha e outra se abre em semanas, não em dias. <b>Eclipse lunar:</b> culminância e revelação — o que estava maduro cai, o que estava escondido aparece.</p>" +
      "<p><b>Como ler no seu mapa:</b> o signo do eclipse mostra o assunto; a casa onde ele cai no seu mapa mostra a área da vida. Eclipses sobre o seu Sol, Lua ou Ascendente (±5°) são os que você sente na pele.</p>" +
      '<p class="tool-note">As datas exatas de cada temporada são publicadas nas efemérides do ano; o efeito tradicional de um eclipse dura até a temporada seguinte (~6 meses).</p>';

    renderToolResult(ui.resBox, "☉ ☽", "Eclipses — temporadas e significado", corpo, "", [], true);
  }

  function calcHoras(ui) {
    var hoje = new Date();
    var dias = ["Sol", "Lua", "Marte", "Mercúrio", "Júpiter", "Vênus", "Saturno"];
    var regenteDia = dias[hoje.getDay()];
    var ordem = ["Saturno", "Júpiter", "Marte", "Sol", "Vênus", "Mercúrio", "Lua"];
    var ini = ordem.indexOf(regenteDia);
    var nomes = {
      Sol: "☉ Sol — autoridade, clareza, pedir favor a superiores",
      Lua: "☽ Lua — casa, família, intuição, prata e viagens curtas",
      Marte: "♂ Marte — coragem, disputa, cirurgia, esporte",
      "Mercúrio": "☿ Mercúrio — estudo, comércio, palavra, contratos",
      "Júpiter": "♃ Júpiter — justiça, fé, expansão, pedir aumento",
      "Vênus": "♀ Vênus — amor, beleza, arte, prazer",
      Saturno: "♄ Saturno — estrutura, dever, coisas antigas, disciplina"
    };
    var hAtual = hoje.getHours();
    var atual = hAtual >= 6 && hAtual < 18 ? ordem[(ini + (hAtual - 6)) % 7] : null;
    var linhas = [];
    for (var i = 0; i < 12; i++) {
      var horaIni = 6 + i;
      var p = ordem[(ini + i) % 7];
      var cls = hAtual === horaIni ? ' class="is-current"' : "";
      linhas.push(
        "<tr" + cls + "><td>" + horaIni + ":00 – " + (horaIni + 1) + ":00</td><td>" + nomes[p] + "</td></tr>"
      );
    }
    var corpo =
      "<p>Hoje é dia regido por <b>" + regenteDia + "</b> (a primeira hora do dia é sempre a do regente). " +
      (atual
        ? "<b>Agora é hora de " + atual + "</b>: " + nomes[atual] + "."
        : "Agora é noite — as horas noturnas seguem a mesma sequência a partir do pôr do Sol.") +
      "</p>" +
      '<div class="num-table-wrap astro-table-wrap"><table class="astro-table" aria-label="Horas planetárias de hoje">' +
      '<thead><tr><th scope="col">Hora do dia</th><th scope="col">Regente e uso tradicional</th></tr></thead>' +
      "<tbody>" + linhas.join("") + "</tbody></table></div>";

    renderToolResult(ui.resBox, "♄ ♃ ♂ ☉ ♀ ☿ ☽", "Horas planetárias de hoje", corpo, "", [], true);
  }

  function calcLcal(ui) {
    var hoje = new Date();
    var y = hoje.getFullYear();
    var m = hoje.getMonth();
    var achados = [];
    for (var d = 1; d <= 31; d++) {
      var dt = new Date(y, m, d);
      if (dt.getMonth() !== m) break;
      var f = faseLua(dt);
      var age = Number(f.age);
      if (age < 1 || (age > 13.9 && age < 15.6) || (age > 6.5 && age < 8.2) || (age > 21.3 && age < 22.9)) {
        var nome =
          age < 1
            ? "🌑 Lua Nova"
            : age < 8.2
              ? "🌓 Quarto Crescente"
              : age < 15.6
                ? "🌕 Lua Cheia"
                : "🌗 Quarto Minguante";
        if (!achados.some(function (x) { return x.nome === nome; })) {
          achados.push({ nome: nome, dia: d, dt: dt });
        }
      }
    }
    var corpo =
      achados
        .map(function (x) {
          return (
            "<p><b>" + x.nome + " — dia " + x.dia + "</b> (" +
            x.dt.toLocaleDateString("pt-BR", { weekday: "long" }) + ")</p>"
          );
        })
        .join("") +
      '<p class="tool-note">Datas pelo cálculo astronômico simplificado da idade da Lua — podem variar um dia em relação ao calendário oficial.</p>';

    renderToolResult(
      ui.resBox,
      "☾",
      "Calendário lunar — " + hoje.toLocaleDateString("pt-BR", { month: "long", year: "numeric" }),
      corpo,
      "",
      [],
      true
    );
  }

  function calcLVazia(ui) {
    var hoje = new Date();
    var v = luaVazia(hoje);
    renderToolResult(
      ui.resBox,
      v.vazia ? "Lua fora de curso" : "Lua em curso",
      "Lua vazia — agora",
      "<p>" + v.txt + "</p>",
      "",
      [],
      true
    );
  }

  function calcTarot(ui, inputs) {
    var raw = inputs.data.value;
    var dt = new Date();
    if (raw) {
      var parsed = parseIsoToNoonDate(raw);
      if (!parsed) {
        ui.showError("Informe uma data válida ou deixe em branco para sortear a de hoje.", inputs.data);
        return;
      }
      dt = parsed.date;
    }
    ui.clearError([inputs.data]);

    var c = cartaDoDia(dt);
    var corpo =
      "<p>A carta preside o dia com o tema de <b>" + c.nome.toLowerCase() + "</b>: " + c.txt +
      ". Trabalhe com ela, não contra ela — o Tarot do dia é conselho, não sentença.</p>";

    renderToolResult(
      ui.resBox,
      c.n + " · " + c.nome,
      "Carta do dia — " + dt.toLocaleDateString("pt-BR"),
      corpo,
      "",
      [],
      true,
      "Arcano Maior " + c.n
    );
  }

  function calcPedra(ui, inputs) {
    var m = Number(inputs.mes.value);
    var p = PEDRAS[m] || PEDRAS[1];
    var corpo =
      "<p><b>" + p[0] + "</b> — " + p[1] +
      ". Uso tradicional: carregar junto ao corpo ou no ambiente de trabalho/oração por 7 dias seguidos, limpando antes em água corrente e energizando à luz da Lua.</p>";

    renderToolResult(ui.resBox, p[0], "Pedra do mês", corpo, "", [], true, "Mês " + m);
  }

  function calcSin(ui, inputs) {
    var p1 = parseIsoToNoonDate(inputs.d1.value);
    var p2 = parseIsoToNoonDate(inputs.d2.value);
    if (!p1) {
      ui.showError("Informe uma data de nascimento válida para a Pessoa 1.", inputs.d1);
      return;
    }
    if (!p2) {
      ui.showError("Informe uma data de nascimento válida para a Pessoa 2.", inputs.d2);
      return;
    }
    ui.clearError([inputs.d1, inputs.d2]);

    var s1 = signoSolarDe(p1.p.dia, p1.p.mes);
    var s2 = signoSolarDe(p2.p.dia, p2.p.mes);
    var l1 = signoDe(lonLua(p1.date));
    var l2 = signoDe(lonLua(p2.date));
    var v1 = signoDe(lonPlaneta(p1.date, PLAN_BASE["Vênus"][0], PLAN_BASE["Vênus"][1]));
    var v2 = signoDe(lonPlaneta(p2.date, PLAN_BASE["Vênus"][0], PLAN_BASE["Vênus"][1]));

    function din(a, b) {
      var ea = SIG_ELEM[a];
      var eb = SIG_ELEM[b];
      if (a === b) {
        return "mesmo signo — reconhecimento imediato, espelho total (e risco de amplificar a mesma sombra)";
      }
      if (ea === eb) {
        return "mesmo elemento (" + ea + ") — linguagem comum, entendimento natural";
      }
      if ((ea === "Fogo" && eb === "Ar") || (ea === "Ar" && eb === "Fogo")) {
        return "Fogo e Ar — combinação que se alimenta: entusiasmo e ideia em movimento";
      }
      if ((ea === "Terra" && eb === "Água") || (ea === "Água" && eb === "Terra")) {
        return "Terra e Água — combinação fecunda: cuidado que vira construção";
      }
      return ea + " com " + eb + " — elementos que não se traduzem sozinhos: a relação pede tradução consciente, e é aí que ela cresce";
    }

    var corpo =
      "<p><b>Sol " + SIGNOS[s1] + " × Sol " + SIGNOS[s2] + "</b> (essência): " + din(s1, s2) + ".</p>" +
      "<p><b>Lua " + SIGNOS[l1] + " × Lua " + SIGNOS[l2] + "</b> (emoção e convivência): " + din(l1, l2) + ".</p>" +
      "<p><b>Vênus " + SIGNOS[v1] + " × Vênus " + SIGNOS[v2] + "</b> (amor e prazer): " + din(v1, v2) + ".</p>" +
      '<p class="tool-note">Sinastria completa cruza os dois mapas inteiros (casas e aspectos); este é o trio que resume a dinâmica afetiva.</p>';

    renderToolResult(
      ui.resBox,
      SIGNOS[s1] + " × " + SIGNOS[s2],
      "Sinastria",
      corpo,
      "",
      [],
      true,
      "Sol × Sol · Lua × Lua · Vênus × Vênus"
    );
  }

  function calcElem(ui, inputs) {
    var a = Number(inputs.s1.value);
    var b = Number(inputs.s2.value);
    var ea = SIG_ELEM[a];
    var eb = SIG_ELEM[b];
    var txt;
    if (ea === eb) {
      txt = "<b>" + ea + " com " + eb + ":</b> mesma linguagem — afinidade natural e o mesmo ponto cego. O par precisa importar o que falta (os outros elementos) de fora.";
    } else if ((ea === "Fogo" && eb === "Ar") || (ea === "Ar" && eb === "Fogo")) {
      txt = "<b>Fogo com Ar:</b> o Ar alimenta a chama e o Fogo dá direção ao vento — dupla de movimento, ideias e entusiasmo. Cuidado: muito ar e fogo, pouca aterrissagem.";
    } else if ((ea === "Terra" && eb === "Água") || (ea === "Água" && eb === "Terra")) {
      txt = "<b>Terra com Água:</b> a Água fecunda a Terra e a Terra dá leito ao rio — dupla de cuidado, construção e intimidade. Cuidado: lama — emoção e teimosia paradas.";
    } else {
      txt = "<b>" + ea + " com " + eb + ":</b> elementos sem afinidade natural — a tradução é consciente: um traz o que o outro não tem, e a relação vira escola. Funciona quando há respeito pelo ritmo alheio.";
    }

    renderToolResult(
      ui.resBox,
      SIGNOS[a] + " × " + SIGNOS[b],
      "Compatibilidade por elemento",
      "<p>" + txt + "</p>",
      "",
      [],
      true,
      ea + " × " + eb
    );
  }

  function calcElet(ui, inputs) {
    var tipo = inputs.tipo.value;
    var mv = inputs.mes.value.trim();
    var match = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(mv);
    if (!match) {
      ui.showError("Escolha um mês e ano válidos (ex.: 2026-11).", inputs.mes);
      return;
    }
    ui.clearError([inputs.mes]);

    var y = Number(match[1]);
    var m = Number(match[2]);
    var regras = {
      casamento: {
        evitar: ["Lua Nova", "Lua Minguante"],
        bom: ["Touro", "Libra", "Câncer", "Peixes"],
        txt: "Vênus manda no casamento: Lua crescente ou cheia, em signo de Vênus ou de Água, fora de curso evitado."
      },
      empresa: {
        evitar: ["Lua Minguante"],
        bom: ["Capricórnio", "Touro", "Virgem", "Leão"],
        txt: "Empresa pede Lua crescente, signo de Terra (base) ou Leão (visibilidade) e Mercúrio direto — assine de manhã, em hora de Júpiter ou do Sol."
      },
      viagem: {
        evitar: ["Lua Nova"],
        bom: ["Sagitário", "Gêmeos", "Peixes"],
        txt: "Viagem pede Lua em signo mutável e fora do vazio de curso na hora da partida."
      }
    };
    var r = regras[tipo];
    var bons = [];
    for (var d = 1; d <= 31; d++) {
      var dt = new Date(y, m - 1, d);
      if (dt.getMonth() !== m - 1) break;
      var f = faseLua(dt);
      var sl = SIGNOS[signoDe(lonLua(dt))];
      if (!r.evitar.includes(f.nome) && r.bom.includes(sl) && !luaVazia(dt).vazia) {
        bons.push({ d: d, fase: f.nome, signo: sl });
      }
    }
    bons = bons.slice(0, 5);
    var tipoNome = { casamento: "casamento", empresa: "empresa", viagem: "viagem" }[tipo] || tipo;
    var corpo =
      "<p>" + r.txt + "</p>" +
      (bons.length
        ? bons
            .map(function (b) {
              return (
                "<p><b>Dia " + b.d + "</b> — Lua " + b.fase.toLowerCase() +
                " em " + b.signo + ": bom momento para " + tipoNome + ".</p>"
              );
            })
            .join("")
        : "<p>Nenhum dia ideal neste mês pelos critérios clássicos — escolha uma Lua crescente fora de curso e trabalhe com o que há: eleição perfeita é rara, eleição boa é possível.</p>");

    renderToolResult(
      ui.resBox,
      "☾ ✦",
      "Melhores datas — " + match[2] + "/" + match[1],
      corpo,
      "",
      [],
      true
    );
  }

  function calcChin(ui, inputs) {
    var anoRaw = inputs.ano.value.trim();
    var ano = parseInt(anoRaw, 10);
    if (!anoRaw || isNaN(ano) || ano < 1 || ano > 9999) {
      ui.showError("Informe um ano de nascimento válido (ex.: 1996).", inputs.ano);
      return;
    }
    var mesRaw = inputs.mes.value.trim();
    var mes = 6;
    if (mesRaw !== "") {
      mes = parseInt(mesRaw, 10);
      if (isNaN(mes) || mes < 1 || mes > 12) {
        ui.showError("Informe um mês válido entre 1 e 12 (ou deixe em branco).", inputs.mes);
        return;
      }
    }
    ui.clearError([inputs.ano, inputs.mes]);

    var a = ano;
    if (mes === 1 || mes === 2) a = ano - 1;
    var animal = CHINES[((a - 4) % 12 + 12) % 12];
    var corpo =
      "<p><b>" + animal + ":</b> " + CHINES_TXT[animal] +
      ". No sistema chinês, o animal do ano dá o temperamento de base; o animal do mês (pilar interno) refina a leitura.</p>";

    renderToolResult(
      ui.resBox,
      animal,
      "Seu signo chinês",
      corpo,
      "",
      [],
      true,
      "Ano de " + ano + (a !== ano ? " (ajustado pelo Ano Novo Lunar)" : "")
    );
  }

  function meuArcanum(ui, inputs) {
    var nome = inputs.nome.value.trim();
    var ds = inputs.data.value;
    var hora = inputs.hora.value;
    var local = inputs.local.value.trim();

    var somaNome = nomeSoma(nome, "todas");
    if (!nome || !somaNome.usados.length) {
      ui.showError("Informe seu nome completo para revelar seu Arcanum.", inputs.nome);
      return;
    }
    var parsed = parseIsoToNoonDate(ds);
    if (!parsed) {
      ui.showError("Informe uma data de nascimento válida para revelar seu Arcanum.", inputs.data);
      return;
    }
    ui.clearError([inputs.nome, inputs.data, inputs.hora, inputs.local]);

    var nasc = parsed.date;
    var ap = NUMTOOLS.find(function (t) { return t.id === "anop"; }).fn(ds);
    var mp = NUMTOOLS.find(function (t) { return t.id === "mesp"; }).fn(ds);
    var dp = NUMTOOLS.find(function (t) { return t.id === "diap"; }).fn(ds);
    var cv = caminhoVida(ds);
    var ex = reduzir(somaNome.soma, []);
    var fl = faseLua(new Date());
    var carta = cartaDoDia(new Date());
    var sol = signoSolarDe(parsed.p.dia, parsed.p.mes);
    var lua = signoDe(lonLua(nasc));
    var ascTxt = hora ? " · Ascendente aproximado em " + SIGNOS[ascendente(nasc, hora, -23.5)] : "";

    var corpo =
      "<h4>✦ Retrato</h4>" +
      "<p><b>" + escapeHTML(nome) + "</b> — Caminho de Vida <b>" + cv.valor + "</b> (" + INTERP[cv.valor].t + "), " +
      "Expressão <b>" + ex + "</b>, Sol em " + SIGNOS[sol] + ", Lua em " + SIGNOS[lua] +
      ascTxt + (local ? " · nascimento em " + escapeHTML(local) : "") + ".</p>" +
      "<h4>☉ Arcanum Anual — Ano Pessoal " + ap.v + "</h4>" +
      interpHTML(ap.v) +
      anoPessoalTexto(ap.v) +
      "<h4>☽ Arcanum Mensal — Mês Pessoal " + mp.v + "</h4>" +
      interpHTML(mp.v) +
      "<p><b>Lua do mês:</b> o mês atravessa as quatro fases — plante na Nova, aja na Crescente, colha e veja na Cheia, solte na Minguante. Hoje estamos na <b>" + fl.nome + "</b>.</p>" +
      "<h4>✦ Arcanum Diário — Dia Pessoal " + dp.v + "</h4>" +
      interpHTML(dp.v) +
      "<p><b>Carta do dia:</b> " + carta.nome + " — " + carta.txt +
      ". <b>Fase da Lua hoje:</b> " + fl.nome + " (" + fl.ilum + "% iluminada). " + fl.txt + "</p>";

    renderToolResult(
      ui.resBox,
      ap.v + " · " + mp.v + " · " + dp.v,
      "Seu Arcanum completo",
      corpo,
      "Caminho de Vida " + cv.valor + " · Expressão " + ex,
      [],
      true,
      "Ano · Mês · Dia Pessoal"
    );
  }

  function buildAstro() {
    var box = document.getElementById("astro-tools");
    if (!box) return;
    box.innerHTML = "";

    var hoje = new Date();
    var signosOpts = SIGNOS.map(function (s, i) {
      return { value: i, label: SIG_GLY[i] + " " + s };
    });
    var mesesNomes = [
      "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
      "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
    ];

    // 1: Mapa astral completo
    (function () {
      var ui = createToolCard(
        "mapa",
        "Mapa astral completo — planetas, casas, Nodos, Quíron e Lilith",
        "Informe data, hora e cidade de nascimento. Calculamos Sol, Lua, Mercúrio, Vênus, Marte, Júpiter, Saturno, Urano, Netuno e Plutão nos signos e nas 12 casas (sistema de casas inteiras a partir do Ascendente), Ascendente, Meio do Céu, Nodos Lunares, Quíron, Lilith e o elemento predominante."
      );
      var fData = createFieldGroup("mapa-data", "Data de nascimento", "date");
      var fHora = createFieldGroup("mapa-hora", "Hora de nascimento", "time");
      fHora.input.value = "12:00";
      var fCid = createFieldGroup("mapa-cidade", "Cidade de nascimento (opcional)", "text", "Ex.: São Paulo");
      var fLat = createNumberGroup("mapa-lat", "Latitude (aprox.)", { step: "0.1", value: "-23.5" });

      ui.form.appendChild(createFieldRow([fData.group, fHora.group]));
      ui.form.appendChild(createFieldRow([fCid.group, fLat.group]));
      ui.form.appendChild(ui.errorEl);
      ui.form.appendChild(ui.btn);

      var inputs = { data: fData.input, hora: fHora.input, cidade: fCid.input, lat: fLat.input };
      bindClearOnInput(ui, [fData.input, fHora.input, fCid.input, fLat.input]);
      ui.form.addEventListener("submit", function (event) {
        event.preventDefault();
        mapaAstral(ui, inputs);
      });
      box.appendChild(ui.card);
    })();

    // 2: Signo solar, lunar e ascendente
    (function () {
      var ui = createToolCard(
        "signos",
        "Signo solar, lunar e ascendente",
        "O trio fundamental do mapa: essência (Sol), emoção (Lua) e porta de entrada (Ascendente). A Lua e o Ascendente usam a hora de nascimento."
      );
      var fData = createFieldGroup("in-sig-data", "Data de nascimento", "date");
      var fHora = createFieldGroup("in-sig-hora", "Hora de nascimento", "time");
      fHora.input.value = "12:00";
      var fLat = createNumberGroup("in-sig-lat", "Latitude da cidade (aprox.)", { step: "0.1", value: "-23.5" });

      ui.form.appendChild(createFieldRow([fData.group, fHora.group]));
      ui.form.appendChild(fLat.group);
      ui.form.appendChild(ui.errorEl);
      ui.form.appendChild(ui.btn);

      var inputs = { data: fData.input, hora: fHora.input, lat: fLat.input };
      bindClearOnInput(ui, [fData.input, fHora.input, fLat.input]);
      ui.form.addEventListener("submit", function (event) {
        event.preventDefault();
        calcSignos(ui, inputs);
      });
      box.appendChild(ui.card);
    })();

    // 3: Horóscopo dia, semana e mês
    (function () {
      var ui = createToolCard(
        "horo",
        "Horóscopo — dia, semana e mês",
        "Leitura do período para o seu signo solar, ancorada na fase da Lua e nos temas do céu atual."
      );
      var fSigno = createSelectGroup("in-horo-signo", "Seu signo", signosOpts, 0);
      var fPer = createSelectGroup(
        "in-horo-per",
        "Período",
        [
          { value: "dia", label: "Hoje" },
          { value: "semana", label: "Esta semana" },
          { value: "mes", label: "Este mês" }
        ],
        "dia"
      );

      ui.form.appendChild(createFieldRow([fSigno.group, fPer.group]));
      ui.form.appendChild(ui.errorEl);
      ui.form.appendChild(ui.btn);

      var inputs = { signo: fSigno.input, periodo: fPer.input };
      ui.form.addEventListener("submit", function (event) {
        event.preventDefault();
        calcHoro(ui, inputs);
      });
      box.appendChild(ui.card);
    })();

    // 4: Trânsitos do dia sobre o seu mapa
    (function () {
      var ui = createToolCard(
        "trans",
        "Trânsitos do dia sobre o seu mapa",
        "Onde os planetas de hoje estão tocando o seu Sol, a sua Lua e o seu Ascendente de nascimento: os contatos (conjunções e oposições) que colorem o seu momento."
      );
      var fData = createFieldGroup("in-tr-data", "Data de nascimento", "date");
      var fHora = createFieldGroup("in-tr-hora", "Hora de nascimento", "time");
      fHora.input.value = "12:00";

      ui.form.appendChild(createFieldRow([fData.group, fHora.group]));
      ui.form.appendChild(ui.errorEl);
      ui.form.appendChild(ui.btn);

      var inputs = { data: fData.input, hora: fHora.input };
      bindClearOnInput(ui, [fData.input, fHora.input]);
      ui.form.addEventListener("submit", function (event) {
        event.preventDefault();
        calcTrans(ui, inputs);
      });
      box.appendChild(ui.card);
    })();

    // 5: Revolução Solar
    (function () {
      var ui = createToolCard(
        "revsol",
        "Revolução Solar — o mapa do seu ano",
        "O mapa levantado para o momento exato em que o Sol volta ao grau do seu nascimento: o tema do seu ano, do aniversário ao próximo."
      );
      var fData = createFieldGroup("in-rs-data", "Data de nascimento", "date");
      ui.form.appendChild(fData.group);
      ui.form.appendChild(ui.errorEl);
      ui.form.appendChild(ui.btn);

      var inputs = { data: fData.input };
      bindClearOnInput(ui, [fData.input]);
      ui.form.addEventListener("submit", function (event) {
        event.preventDefault();
        calcRevSol(ui, inputs);
      });
      box.appendChild(ui.card);
    })();

    // 6: Retrógrados (botão, sem entrada)
    (function () {
      var ui = createToolCard(
        "retro",
        "Retrógrados — calendário e significado",
        "Mercúrio retrógrado três a quatro vezes por ano — e Vênus, Marte e os demais também têm suas estações. Veja o período atual e o que cada retrógrado pede."
      );
      ui.btn.type = "button";
      ui.form.appendChild(ui.btn);
      ui.btn.addEventListener("click", function () {
        calcRetro(ui);
      });
      box.appendChild(ui.card);
    })();

    // 7: Eclipses (botão, sem entrada)
    (function () {
      var ui = createToolCard(
        "ecli",
        "Eclipses — temporadas e significado",
        "Eclipses são luas novas e cheias junto aos Nodos: portais de virada que mexem com o eixo de signos onde caem."
      );
      ui.btn.type = "button";
      ui.form.appendChild(ui.btn);
      ui.btn.addEventListener("click", function () {
        calcEcli(ui);
      });
      box.appendChild(ui.card);
    })();

    // 8: Horas planetárias (botão, sem entrada)
    (function () {
      var ui = createToolCard(
        "hplan",
        "Horas planetárias — a hora certa de cada planeta",
        "Tradição caldeia: cada hora do dia e da noite é regida por um planeta, na ordem Saturno → Júpiter → Marte → Sol → Vênus → Mercúrio → Lua. Use a hora do planeta certo para cada assunto (modelo com nascer do Sol às 6h e pôr do Sol às 18h)."
      );
      ui.btn.type = "button";
      ui.form.appendChild(ui.btn);
      ui.btn.addEventListener("click", function () {
        calcHoras(ui);
      });
      box.appendChild(ui.card);
    })();

    // 9: Calendário lunar do mês (botão, sem entrada)
    (function () {
      var ui = createToolCard(
        "lcal",
        "Calendário lunar do mês",
        "As quatro fases principais deste mês: Nova, Quarto Crescente, Cheia e Quarto Minguante, com as datas."
      );
      ui.btn.type = "button";
      ui.form.appendChild(ui.btn);
      ui.btn.addEventListener("click", function () {
        calcLcal(ui);
      });
      box.appendChild(ui.card);
    })();

    // 10: Lua vazia, fora de curso (botão, sem entrada)
    (function () {
      var ui = createToolCard(
        "lvazia",
        "Lua vazia (fora de curso)",
        'Quando a Lua não faz mais aspectos antes de trocar de signo, a tradição manda não começar o importante: as coisas "não pegam". Verifique agora.'
      );
      ui.btn.type = "button";
      ui.form.appendChild(ui.btn);
      ui.btn.addEventListener("click", function () {
        calcLVazia(ui);
      });
      box.appendChild(ui.card);
    })();

    // 11: Carta do dia, Tarot de 22 Arcanos (nome exato)
    (function () {
      var ui = createToolCard(
        "tarot",
        "Carta do dia, Tarot de 22 Arcanos",
        "Um Arcano Maior sorteado pela data entre os 22 Arcanos do Tarot: a carta que preside o seu dia, na tradição do Tarot."
      );
      var fData = createFieldGroup("in-tarot-data", "Data (opcional — deixe em branco para hoje)", "date");
      ui.form.appendChild(fData.group);
      ui.form.appendChild(ui.errorEl);
      ui.form.appendChild(ui.btn);

      var inputs = { data: fData.input };
      bindClearOnInput(ui, [fData.input]);
      ui.form.addEventListener("submit", function (event) {
        event.preventDefault();
        calcTarot(ui, inputs);
      });
      box.appendChild(ui.card);
    })();

    // 12: Pedra e cristal do mês
    (function () {
      var ui = createToolCard(
        "pedra",
        "Pedra e cristal do mês",
        "A pedra tradicional do mês de nascimento ou do mês atual — e como a tradição manda usá-la."
      );
      var mesOpts = mesesNomes.map(function (m, i) {
        return { value: i + 1, label: m };
      });
      var fMes = createSelectGroup("in-pedra-mes", "Mês", mesOpts, hoje.getMonth() + 1);
      ui.form.appendChild(fMes.group);
      ui.form.appendChild(ui.errorEl);
      ui.form.appendChild(ui.btn);

      var inputs = { mes: fMes.input };
      ui.form.addEventListener("submit", function (event) {
        event.preventDefault();
        calcPedra(ui, inputs);
      });
      box.appendChild(ui.card);
    })();

    // 13: Sinastria entre dois mapas
    (function () {
      var ui = createToolCard(
        "sin",
        "Sinastria — compatibilidade amorosa entre dois mapas",
        "Compara Sol, Lua e Vênus das duas pessoas: essência, emoção e amor — onde o encontro flui e onde pede tradução."
      );
      var fD1 = createFieldGroup("in-sin-d1", "Pessoa 1 — nascimento", "date");
      var fD2 = createFieldGroup("in-sin-d2", "Pessoa 2 — nascimento", "date");

      ui.form.appendChild(createFieldRow([fD1.group, fD2.group]));
      ui.form.appendChild(ui.errorEl);
      ui.form.appendChild(ui.btn);

      var inputs = { d1: fD1.input, d2: fD2.input };
      bindClearOnInput(ui, [fD1.input, fD2.input]);
      ui.form.addEventListener("submit", function (event) {
        event.preventDefault();
        calcSin(ui, inputs);
      });
      box.appendChild(ui.card);
    })();

    // 14: Compatibilidade por elemento
    (function () {
      var ui = createToolCard(
        "elem",
        "Compatibilidade por elemento",
        "Fogo com Ar se alimentam; Terra com Água se fecundam; o mesmo elemento se reconhece. Veja a dinâmica entre dois signos."
      );
      var fS1 = createSelectGroup("in-el-1", "Signo 1", signosOpts, 0);
      var fS2 = createSelectGroup("in-el-2", "Signo 2", signosOpts, 0);

      ui.form.appendChild(createFieldRow([fS1.group, fS2.group]));
      ui.form.appendChild(ui.errorEl);
      ui.form.appendChild(ui.btn);

      var inputs = { s1: fS1.input, s2: fS2.input };
      ui.form.addEventListener("submit", function (event) {
        event.preventDefault();
        calcElem(ui, inputs);
      });
      box.appendChild(ui.card);
    })();

    // 15: Melhor data — astrologia eletiva
    (function () {
      var ui = createToolCard(
        "elet",
        "Melhor data — astrologia eletiva",
        "A arte de escolher o momento: informe o tipo de evento e um mês, e indicamos os melhores dias pela Lua (fase, signo e curso)."
      );
      var fTipo = createSelectGroup(
        "in-elet-tipo",
        "Tipo de evento",
        [
          { value: "casamento", label: "Casamento / união" },
          { value: "empresa", label: "Abrir empresa / assinar contrato" },
          { value: "viagem", label: "Viagem importante" }
        ],
        "casamento"
      );
      var fMes = createFieldGroup("in-elet-mes", "Mês e ano", "month", "AAAA-MM");
      fMes.input.value = hoje.getFullYear() + "-" + String(hoje.getMonth() + 1).padStart(2, "0");

      ui.form.appendChild(createFieldRow([fTipo.group, fMes.group]));
      ui.form.appendChild(ui.errorEl);
      ui.form.appendChild(ui.btn);

      var inputs = { tipo: fTipo.input, mes: fMes.input };
      bindClearOnInput(ui, [fMes.input]);
      ui.form.addEventListener("submit", function (event) {
        event.preventDefault();
        calcElet(ui, inputs);
      });
      box.appendChild(ui.card);
    })();

    // 16: Signo chinês
    (function () {
      var ui = createToolCard(
        "chin",
        "Signo chinês — o animal do ano",
        "No zodíaco chinês, o ano de nascimento (que vira no Ano Novo Lunar, entre 21/jan e 20/fev) dá o animal que rege o seu temperamento."
      );
      var fAno = createNumberGroup("in-chin-ano", "Ano de nascimento", { placeholder: "Ex.: 1996", min: 1, max: 9999 });
      var fMes = createNumberGroup("in-chin-mes", "Mês de nascimento (ajuste Ano Novo Lunar)", {
        placeholder: "1 a 12",
        min: 1,
        max: 12
      });

      ui.form.appendChild(createFieldRow([fAno.group, fMes.group]));
      ui.form.appendChild(ui.errorEl);
      ui.form.appendChild(ui.btn);

      var inputs = { ano: fAno.input, mes: fMes.input };
      bindClearOnInput(ui, [fAno.input, fMes.input]);
      ui.form.addEventListener("submit", function (event) {
        event.preventDefault();
        calcChin(ui, inputs);
      });
      box.appendChild(ui.card);
    })();

    // 17 (D): Seu Arcanum Completo (ao fim do painel Astrologia)
    (function () {
      var ui = createToolCard(
        "arcanum",
        "Seu Arcanum Completo",
        "Informe seu nome completo e sua data de nascimento (hora e cidade opcionais alimentam a parte astrológica) para revelar seu retrato (Caminho de Vida, Expressão, Sol, Lua e Ascendente aproximado) e o Arcanum Anual, Mensal e Diário."
      );
      var fNome = createFieldGroup("arc-nome", "Nome completo", "text", "Seu nome completo de nascimento");
      var fData = createFieldGroup("arc-data", "Data de nascimento", "date");
      var fHora = createFieldGroup("arc-hora", "Hora de nascimento (opcional)", "time");
      var fLocal = createFieldGroup("arc-local", "Cidade de nascimento (opcional)", "text", "Ex.: Salvador, BA");

      ui.form.appendChild(fNome.group);
      ui.form.appendChild(createFieldRow([fData.group, fHora.group]));
      ui.form.appendChild(fLocal.group);
      ui.form.appendChild(ui.errorEl);
      ui.form.appendChild(ui.btn);

      var inputs = { nome: fNome.input, data: fData.input, hora: fHora.input, local: fLocal.input };
      bindClearOnInput(ui, [fNome.input, fData.input, fHora.input, fLocal.input]);
      ui.form.addEventListener("submit", function (event) {
        event.preventDefault();
        meuArcanum(ui, inputs);
      });
      box.appendChild(ui.card);
    })();
  }

  function initAstrologia() {
    renderCeuDeHoje();
    buildAstro();

    var astroTab = document.getElementById("tab-astrologia");
    if (astroTab) {
      astroTab.addEventListener("click", renderCeuDeHoje);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTabGroups();
    initLifePath();
    initOracle();
    initNumerologia();
    initAstrologia();
  });
})();
