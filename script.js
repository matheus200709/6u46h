// Array de perguntas e alternativas
const perguntas = [
  {
    pergunta: "Qual é a capital do Brasil?",
    alternativas: [
      { texto: "São Paulo", correta: false },
      { texto: "Rio de Janeiro", correta: false },
      { texto: "Brasília", correta: true },
      { texto: "Salvador", correta: false },
    ],
  },
  {
    pergunta: "Quem foi o primeiro presidente do Brasil?",
    alternativas: [
      { texto: "Getúlio Vargas", correta: false },
      { texto: "Juscelino Kubitschek", correta: false },
      { texto: "Deodoro da Fonseca", correta: true },
      { texto: "Dom Pedro I", correta: false },
    ],
  },
  {
    pergunta: "Qual é a fórmula da água?",
    alternativas: [
      { texto: "CO2", correta: false },
      { texto: "H2O", correta: true },
      { texto: "O2", correta: false },
      { texto: "N2", correta: false },
    ],
  },
  {
    pergunta: "Em que continente fica o Brasil?",
    alternativas: [
      { texto: "África", correta: false },
      { texto: "Ásia", correta: false },
      { texto: "América", correta: true },
      { texto: "Europa", correta: false },
    ],
  },
  {
    pergunta: "Qual é o maior planeta do sistema solar?",
    alternativas: [
      { texto: "Terra", correta: false },
      { texto: "Marte", correta: false },
      { texto: "Júpiter", correta: true },
      { texto: "Saturno", correta: false },
    ],
  }
];

// Variáveis para controle da avaliação
let respostasCorretas = 0;
let perguntaAtual = 0;

// Função para exibir a pergunta e alternativas
function mostraPergunta() {
  const container = document.getElementById("questao-container");
  const pergunta = perguntas[perguntaAtual];

  // Exibe a pergunta
  const perguntaElement = document.createElement("div");
  perguntaElement.classList.add("pergunta");
  perguntaElement.innerText = pergunta.pergunta;
  container.innerHTML = ''; // Limpa o conteúdo do container antes de exibir a nova pergunta
  container.appendChild(perguntaElement);

  // Exibe as alternativas
  pergunta.alternativas.forEach((alternativa, index) => {
    const alternativaElement = document.createElement("div");
    alternativaElement.classList.add("alternativa");

    const radioInput = document.createElement("input");
    radioInput.type = "radio";
    radioInput.name = `pergunta${perguntaAtual}`;
    radioInput.id = `pergunta${perguntaAtual}_alternativa${index}`;
    radioInput.value = alternativa.correta;

    const label = document.createElement("label");
    label.setAttribute("for", radioInput.id);
    label.innerText = alternativa.texto;

    alternativaElement.appendChild(radioInput);
    alternativaElement.appendChild(label);
    container.appendChild(alternativaElement);
  });
}

// Função para verificar as respostas e calcular a pontuação
function enviarAvaliacao() {
  const alternativasSelecionadas = document.querySelectorAll('input[type="radio"]:checked');
  alternativasSelecionadas.forEach((alternativa) => {
    if (alternativa.value === "true") {
      respostasCorretas++;
    }
  });

  // Exibe a mensagem final com a pontuação
  alert(`Você acertou ${respostasCorretas} de ${perguntas.length} questões.`);
}

// Inicializa a avaliação
function iniciarAvaliacao() {
  mostraPergunta();
}

// Chama a função de inicialização ao carregar a página
window.onload = iniciarAvaliacao;