formulario.addEventListener("submit", (event) => {
  event.preventDefault();

  const nome = campoNome.value.trim();
  const marca = campoMarca.value.trim();
  const quantidade = Number(campoQuantidade.value);
  const preco = Number(campoPreco.value);
  const categoria = campoCategoria.value;

  if (nome === "" || marca === "") {
    mostrarMensagem("Preencha o produto e a marca.", "erro");
    return;
  }

  if (campoQuantidade.value === "" || !Number.isInteger(quantidade) || quantidade < 0) {
    mostrarMensagem("Preencha a quantidade com um número inteiro, de 0 para cima.", "erro");
    return;
  }

  if (campoPreco.value === "" || Number.isNaN(preco) || preco < 0) {
    mostrarMensagem("Preencha um preço válido.", "erro");
    return;
  }

  const novoItem = {
    id: Date.now(),
    nome,
    marca,
    categoria,
    quantidade,
    preco,
    repor: false
  };

  itens.push(novoItem);
  salvarItens(itens);
  renderizar(itens);
  formulario.reset();
  mostrarMensagem(`Produto "${nome}" cadastrado com sucesso!`, "sucesso");
});

function aplicarFiltros() {
  const termo = campoBusca.value.trim().toLowerCase();
  const categoriaEscolhida = filtro.value;
  let visiveis = 0;

  lista.querySelectorAll(".card").forEach((card) => {
    const titulo = card.querySelector("h3").textContent.toLowerCase();
    const mostrar =
      titulo.includes(termo) &&
      (categoriaEscolhida === "todos" || categoriaEscolhida === card.dataset.categoria);

    card.classList.toggle("oculto", !mostrar);
    if (mostrar) {
      visiveis++;
    }
  });

  contador.textContent =
    visiveis === 1 ? "1 produto encontrado" : `${visiveis} produtos encontrados`;
}

campoBusca.addEventListener("input", aplicarFiltros);
filtro.addEventListener("change", aplicarFiltros);

async function iniciar() {
  aplicarPreferencias();
  itens = carregarItens() || await buscarItensDoServidor();
  salvarItens(itens);
  renderizar(itens);
  darBoasVindas();
}

iniciar();
