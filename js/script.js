/*
   Essa função confere o agendamento da página de cadastro.
   É chamada pelo botão de conferir agendamento (onclick).
   Ela verifica se o usuário escolheu serviço, dia e horário válidos e mostra o valor total.
*/
function conferirAgendamento() {
    // apaga o resultado do agendamento anterior
    document.getElementById("resultado-agendamento").innerHTML = "";
    // checked vai ser true se a caixinha estiver marcada e false se não
    var banho = document.getElementById("servico-banho").checked;
    var tosa = document.getElementById("servico-tosa").checked;
    var teleBusca = document.getElementById("metodo-busca").checked;

    // data e hora no formato 2026-12-03T23:59
    var dataHora = document.getElementById("data-hora").value;

    if (banho == false && tosa == false) {
        alert("Escolha pelo menos um serviço: banho ou tosa.");
    } else if (dataHora == "") {
        alert("Escolha o dia e o horário no calendário.");
    } else {
        // transforma o texto do calendário em um formato que o js entende
        var data = new Date(dataHora);
        var diaSemana = data.getDay();     // 0 é domingo, 1 é segunda...
        var hora = data.getHours();
        var minutos = data.getMinutes();

        if (diaSemana == 0) {
        alert("Não abrimos aos domingos. Escolha um dia de segunda a sábado.");
        } else if (hora < 8 || hora > 18 || (hora == 18 && minutos > 30)) {
        alert("Atendemos das 8h às 18h30. Escolha outro horário.");
        } else {

        // calcula o valor
        var valor;
        if (banho && tosa) {
            valor = 95;
        } else if (banho) {
            valor = 50;
        } else {
            valor = 60;
        }

        // tele-busca custa +15 reais
        if (teleBusca) {
            valor = valor + 15;
        }

        // escreve o resultado no "resultado-agendamento"
        document.getElementById("resultado-agendamento").innerHTML =
            "Horário disponível! Valor total: <strong>R$ " + valor + ",00</strong>";
        }
    }
}

/*
   Aviso de "Aberto agora" ou "Fechado" com horas no cabeçalho de todas as páginas (span id="status-loja").
   O setInterval chama a função a cada 1 segundo e o aviso muda sozinho no horário certo.
*/
function atualizarStatusLoja() {
  var agora = new Date();             // data e hora de agora
  var diaSemana = agora.getDay();     // 0 é domingo, 1 é segunda...
  var hora = agora.getHours();
  var minutos = agora.getMinutes();
  var relogio = agora.toLocaleTimeString();   // as horas: 23:59:59
  var status = document.getElementById("status-loja");

  // fica aberto só de segunda a sábado, das 8 até as 18:30
  if (diaSemana != 0 && hora >= 8 && (hora < 18 || (hora == 18 && minutos < 30))) {
    status.innerHTML = "<strong>Aberto agora</strong> · " + relogio;        //O inner escreve/atualiza o resultado
    status.style.color = "#634083";   // se estiver aberto fica roxo
  } else {
    status.innerHTML = "<strong>Fechado</strong> · " + relogio;
    status.style.color = "#3D4A81";   // se estiver fechado fica azul
  }
}

atualizarStatusLoja();  // mostra o aviso na hora que a página abre
setInterval(atualizarStatusLoja, 1000);   // e o setInterval fica repetindo essa função a cada segundo