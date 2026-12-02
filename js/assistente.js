(function () {
  var log = document.getElementById("chat-log");
  var form = document.getElementById("chat-form");
  var input = document.getElementById("chat-input");
  var suggestions = document.getElementById("chat-suggestions");

  var replies = [
    {
      keys: ["oi", "olá", "ola", "bom dia", "boa tarde", "boa noite"],
      text: "Olá! Sou um assistente de demonstração da Ao Lado. Posso falar sobre sites, chatbots, QR Codes, planos e o diagnóstico gratuito. O que você gostaria de saber?"
    },
    {
      keys: ["site", "landing", "página", "pagina"],
      text: "A Ao Lado desenvolve sites profissionais e landing pages, feitos para o seu negócio aparecer bem no celular e no computador. O escopo e o prazo entram na proposta depois do diagnóstico."
    },
    {
      keys: ["chatbot", "assistente", "whatsapp", "atendimento", "ia"],
      text: "Os chatbots da Ao Lado ajudam a responder perguntas frequentes, organizar o atendimento e, em projetos mais avançados, integrar agenda ou outros sistemas. Esta conversa é só uma demonstração com respostas prontas."
    },
    {
      keys: ["qr", "cardápio", "cardapio", "restaurante"],
      text: "QR Codes inteligentes servem para cardápio, catálogo ou um link que você atualiza sem imprimir de novo. Há uma demonstração de restaurante no site, se quiser ver um exemplo."
    },
    {
      keys: ["preço", "preco", "valor", "quanto", "plano", "investimento"],
      text: "O plano Essencial começa a partir de R$ 800 para montar, com manutenção a partir de R$ 150 por mês. O Inteligente começa a partir de R$ 2.800. O Personalizado é sob orçamento, a partir de R$ 5.500. O diagnóstico é gratuito."
    },
    {
      keys: ["prazo", "tempo", "demora"],
      text: "Os prazos dependem do que o seu negócio precisa e só começam a contar quando o escopo está alinhado na proposta."
    },
    {
      keys: ["diagnóstico", "diagnostico", "gratuito", "orçamento", "orcamento"],
      text: "O diagnóstico é gratuito e sem compromisso. No WhatsApp a gente entende o que você precisa e monta uma proposta com soluções, valores, prazos e entregáveis."
    },
    {
      keys: ["dono", "conta", "propriedade", "meu nome"],
      text: "O site e as contas ficam no seu nome. A Ao Lado ajuda a montar e a cuidar, mas a titularidade é do cliente, conforme o contrato."
    }
  ];

  var fallback = "Sou uma demonstração com respostas prontas e posso não cobrir essa pergunta. Para uma conversa real com a Ao Lado, chame no WhatsApp.";
  var greet = replies[0].text;

  function add(role, text) {
    var el = document.createElement("div");
    el.className = "chat-msg " + role;
    el.textContent = text;
    log.appendChild(el);
    log.scrollTop = log.scrollHeight;
  }

  function answer(q) {
    var t = (q || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    for (var i = 0; i < replies.length; i++) {
      for (var k = 0; k < replies[i].keys.length; k++) {
        var key = replies[i].keys[k].normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        if (t.indexOf(key) !== -1) return replies[i].text;
      }
    }
    return fallback;
  }

  function send(text) {
    text = (text || "").trim();
    if (!text) return;
    add("user", text);
    window.setTimeout(function () { add("bot", answer(text)); }, 280);
  }

  add("bot", greet);

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var value = input.value;
      input.value = "";
      send(value);
    });
  }

  var prompts = ["Como funciona o diagnóstico?", "Quanto custa?", "Vocês fazem chatbot?", "De quem é o site?"];
  if (suggestions) {
    prompts.forEach(function (p) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = p;
      b.addEventListener("click", function () { send(p); });
      suggestions.appendChild(b);
    });
  }
})();
