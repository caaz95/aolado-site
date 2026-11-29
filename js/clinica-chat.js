(function () {
  var log = document.getElementById("chat-log");
  var form = document.getElementById("chat-form");
  var input = document.getElementById("chat-input");
  var suggestions = document.getElementById("chat-suggestions");
  if (!log || !form) return;

  var replies = [
    { keys: ["oi", "olá", "ola", "bom dia", "boa tarde"], text: "Olá! Sou o assistente de demonstração da Clara Saúde. Posso falar sobre horários, como pedir um agendamento e o funcionamento da clínica." },
    { keys: ["horário", "horario", "funciona", "abre", "fecha", "amanhã", "amanha"], text: "De segunda a sexta, das 8h às 18h, com intervalo de 12h às 13h. No sábado, das 8h às 12h, conforme a agenda da semana." },
    { keys: ["agendar", "agenda", "consulta", "horário de", "marcar", "reservar"], text: "Nesta demonstração, o pedido de horário é feito no formulário mais abaixo nesta página. Em um projeto real, o assistente poderia oferecer horários e confirmar pelo WhatsApp." },
    { keys: ["cancelar", "remarcar", "desmarcar"], text: "Em um projeto real, o assistente poderia orientar o cancelamento ou o reagendamento. Aqui, isso é só uma resposta de demonstração." },
    { keys: ["endereço", "endereco", "onde", "fica"], text: "Esta clínica é fictícia e não tem endereço real. A demonstração serve para mostrar o fluxo de um site de clínica." }
  ];
  var fallback = "Sou uma demonstração com respostas prontas. Para falar com a Ao Lado sobre um chatbot como este, use o WhatsApp no canto da página.";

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
    window.setTimeout(function () { add("bot", answer(text)); }, 260);
  }
  add("bot", replies[0].text);
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var value = input.value;
    input.value = "";
    send(value);
  });
  ["Qual o horário?", "Como agendar?", "Onde fica?"].forEach(function (p) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = p;
    b.addEventListener("click", function () { send(p); });
    suggestions.appendChild(b);
  });
})();
