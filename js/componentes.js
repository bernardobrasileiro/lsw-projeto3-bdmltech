let temporizadorMensagem;

function mostrarMensagem(texto, tipo = "info") {
  mensagem.textContent = texto;
  mensagem.className = `mensagem mensagem--${tipo}`;
  clearTimeout(temporizadorMensagem);
  temporizadorMensagem = setTimeout(() => {
    mensagem.textContent = "";
    mensagem.className = "mensagem";
  }, 3000);
}

function criarBotao(texto, acao, classe) {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = texto;
  botao.dataset.acao = acao;
  botao.className = classe;
  return botao;
}

function criarCard(item) {
  const card = document.createElement("article");
  card.className = "card";
  card.dataset.id = item.id;
  card.dataset.categoria = item.categoria;

  const titulo = document.createElement("h3");
  titulo.textContent = item.nome;

  const marca = document.createElement("p");
  marca.textContent = item.marca;

  const precoFormatado = (Number(item.preco) || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });

  const info = document.createElement("p");
  info.className = "card__preco";
  info.textContent = `${item.quantidade} unidade(s) em estoque • ${precoFormatado} un.`;

  card.append(titulo, marca, info);

  if (item.repor) {
    const alerta = document.createElement("p");
    alerta.className = "card__alerta";
    alerta.textContent = "REPOR! Produto marcado para reposição.";
    card.appendChild(alerta);
  }

  const botoes = document.createElement("div");
  botoes.className = "card__botoes";
  botoes.append(
    criarBotao(item.repor ? "Desfazer reposição" : "Marcar reposição", "alternar", "btn-card"),
    criarBotao("Remover do estoque", "remover", "btn-card")
  );
  card.appendChild(botoes);

  card.classList.toggle("card--marcado", item.repor);

  return card;
}

function renderizar(dados) {
  lista.replaceChildren();
  dados.forEach((item) => {
    lista.appendChild(criarCard(item));
  });
  aplicarFiltros();
  animarNumero(document.querySelector("#total"), dados.length);
}

lista.addEventListener("click", (event) => {
  const botao = event.target.closest("button");
  if (!botao) {
    return;
  }

  const card = botao.closest(".card");
  if (!card) {
    return;
  }

  const id = Number(card.dataset.id);
  const acao = botao.dataset.acao;

  if (acao === "remover") {
    itens = itens.filter((item) => item.id !== id);
    mostrarMensagem("Produto removido do estoque.", "info");
  } else if (acao === "alternar") {
    const item = itens.find((item) => item.id === id);
    if (!item) {
      return;
    }
    item.repor = !item.repor;
  } else {
    return;
  }

  salvarItens(itens);
  renderizar(itens);
});
