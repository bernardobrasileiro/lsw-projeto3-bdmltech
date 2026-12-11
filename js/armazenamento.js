function salvarItens(itens) {
  try {
    localStorage.setItem("itens", JSON.stringify(itens));
  } catch (erro) {
    mostrarMensagem("Não foi possível salvar os dados no navegador.", "erro");
  }
}

function carregarItens() {
  try {
    const texto = localStorage.getItem("itens");
    if (!texto) {
      return null;
    }
    const dados = JSON.parse(texto);
    return Array.isArray(dados) ? dados : null;
  } catch (erro) {
    return null;
  }
}

function gravarCookie(nome, valor, dias) {
  const data = new Date();
  data.setTime(data.getTime() + dias * 24 * 60 * 60 * 1000);
  document.cookie = `${nome}=${encodeURIComponent(valor)}; expires=${data.toUTCString()}; path=/`;
}

function lerCookie(nome) {
  const partes = document.cookie.split("; ");
  for (const parte of partes) {
    const [chave, valor] = parte.split("=");
    if (chave === nome) {
      return decodeURIComponent(valor);
    }
  }
  return null;
}
