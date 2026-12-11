function atualizarTextoBotaoTema() {
  const escuro = document.body.classList.contains("tema-escuro");
  btnTema.textContent = escuro ? "Tema claro" : "Tema escuro";
 }

function aplicarPreferencias() {
  try {
    const tema = localStorage.getItem("tema");
    document.body.classList.toggle("tema-escuro", tema !== "claro");

    campoBusca.value = sessionStorage.getItem("busca") || "";

    const filtroSalvo = sessionStorage.getItem("filtro");
    if (filtroSalvo) {
      filtro.value = filtroSalvo;
      if (filtro.value !== filtroSalvo) {
        filtro.value = "todos";
      }
    }
  } catch (erro) {
    console.log("Não foi possível ler as preferências.");
  }
  atualizarTextoBotaoTema();
 }

btnTema.addEventListener("click", () => {
  const escuro = document.body.classList.toggle("tema-escuro");
  try {
    localStorage.setItem("tema", escuro ? "escuro" : "claro");
  } catch (erro) {
    console.log("Não foi possível guardar o tema.");
  }
  atualizarTextoBotaoTema();
  });

campoBusca.addEventListener("input", () => {
  try {
    sessionStorage.setItem("busca", campoBusca.value);
  } catch (erro) {
    console.log("Não foi possível guardar a busca.");
  }
  });

filtro.addEventListener("change", () => {
  try {
    sessionStorage.setItem("filtro", filtro.value);
  } catch (erro) {
    console.log("Não foi possível guardar o filtro.");
  }
  });

function darBoasVindas() {
  const ultimaVisita = lerCookie("ultimaVisita");
  const data = new Date(Number(ultimaVisita));

  if (ultimaVisita && !Number.isNaN(data.getTime())) {
    mostrarMensagem(
      `Bem-vindo(a) de volta! Última visita: ${data.toLocaleDateString("pt-BR")}.`,
      "info"
    );
  } else {
    mostrarMensagem("Bem-vindo(a)! Esta é a sua primeira visita.", "info");
  }

  gravarCookie("ultimaVisita", Date.now(), 30);
 }
