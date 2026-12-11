const CHAVE_TEMA = "tema";
const CHAVE_BUSCA = "busca";
const CHAVE_FILTRO = "filtro";
const CHAVE_ULTIMA_VISITA = "ultimaVisita";

const botaoTemaPreferencias = document.querySelector("#btn-tema");
const campoBuscaPreferencias = document.querySelector("#campo-busca");
const filtroPreferencias = document.querySelector("#filtro");

function aplicarPreferencias() {
  const temaSalvo = localStorage.getItem(CHAVE_TEMA);

  if (temaSalvo === "escuro") {
    document.body.classList.add("tema-escuro");
  } else if (temaSalvo === "claro") {
    document.body.classList.remove("tema-escuro");
  }

  atualizarTextoBotaoTema();

  if (campoBuscaPreferencias) {
    const buscaSalva = sessionStorage.getItem(CHAVE_BUSCA);
    if (buscaSalva !== null) {
      campoBuscaPreferencias.value = buscaSalva;
    }
  }

  if (filtroPreferencias) {
    const filtroSalvo = sessionStorage.getItem(CHAVE_FILTRO);
    const filtroValido = Array.from(filtroPreferencias.options).some(
      (opcao) => opcao.value === filtroSalvo
    );

    if (filtroValido) {
      filtroPreferencias.value = filtroSalvo;
    }
  }
}

function alternarTema() {
  document.body.classList.toggle("tema-escuro");

  const temaAtual = document.body.classList.contains("tema-escuro")
    ? "escuro"
    : "claro";

  localStorage.setItem(CHAVE_TEMA, temaAtual);
  atualizarTextoBotaoTema();
}

function atualizarTextoBotaoTema() {
  if (!botaoTemaPreferencias) return;

  const temaEscuroAtivo = document.body.classList.contains("tema-escuro");
  botaoTemaPreferencias.textContent = temaEscuroAtivo ? "☀" : "🌙";
  botaoTemaPreferencias.setAttribute(
    "aria-label",
    temaEscuroAtivo ? "Ativar tema claro" : "Ativar tema escuro"
  );
  botaoTemaPreferencias.setAttribute("aria-pressed", String(temaEscuroAtivo));
}

if (botaoTemaPreferencias) {
  botaoTemaPreferencias.addEventListener("click", alternarTema);
}

if (campoBuscaPreferencias) {
  campoBuscaPreferencias.addEventListener("input", () => {
    sessionStorage.setItem(CHAVE_BUSCA, campoBuscaPreferencias.value);
  });
}

if (filtroPreferencias) {
  filtroPreferencias.addEventListener("change", () => {
    sessionStorage.setItem(CHAVE_FILTRO, filtroPreferencias.value);
  });
}

function darBoasVindas() {
  const ultimaVisita = lerCookie(CHAVE_ULTIMA_VISITA);

  if (ultimaVisita) {
    const data = new Date(Number(ultimaVisita));
    const dataValida = !Number.isNaN(data.getTime());
    const dataFormatada = dataValida
      ? data.toLocaleDateString("pt-BR")
      : "data desconhecida";

    mostrarMensagem(
      `Bem-vindo(a) de volta! Última visita: ${dataFormatada}.`,
      "info"
    );
  } else {
    mostrarMensagem(
      "Bem-vindo(a) ao Game Hub! Faça seu primeiro cadastro.",
      "info"
    );
  }

  gravarCookie(CHAVE_ULTIMA_VISITA, Date.now(), 30);
}
