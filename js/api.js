const btnDolar = document.querySelector("#btn-dolar");
const resultadoDolar = document.querySelector("#resultado-dolar");

async function buscarDolar() {
  resultadoDolar.textContent = "Carregando...";
  try {
    const resposta = await fetch("https://economia.awesomeapi.com.br/json/last/USD-BRL");
    if (!resposta.ok) {
      throw new Error(`Erro ${resposta.status}`);
    }
    const dados = await resposta.json();
    const valor = Number(dados.USDBRL.bid).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
    resultadoDolar.textContent = `Dólar hoje: ${valor}`;
  } catch (erro) {
    resultadoDolar.textContent = `Não foi possível buscar a cotação: ${erro.message}`;
  }
}

btnDolar.addEventListener("click", buscarDolar);

async function buscarItensDoServidor() {
  try {
    const resposta = await fetch("http://localhost:3000/api/itens");
    if (!resposta.ok) {
      throw new Error(`Erro ${resposta.status}`);
    }
    const dados = await resposta.json();
    console.log("Dados carregados do servidor.");
    return dados;
  } catch (erro) {
    console.log("Servidor desligado: usando os dados locais.");
    return ITENS_INICIAIS;
  }
}