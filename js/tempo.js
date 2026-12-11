const relogio = document.querySelector("#relogio");

function atualizarRelogio() {
  relogio.textContent = new Date().toLocaleTimeString("pt-BR");
}

atualizarRelogio();
setInterval(atualizarRelogio, 1000);

function animarNumero(elemento, valorFinal, duracao = 800) {
  const inicio = performance.now();

  function passo(agora) {
    const progresso = Math.min((agora - inicio) / duracao, 1);
    elemento.textContent = Math.round(valorFinal * progresso);
    if (progresso < 1) {
      requestAnimationFrame(passo);
    }
  }

  requestAnimationFrame(passo);
}
