const CHAVE_ITENS = "itens";

function salvarItens(listaDeItens) {
  try {
    localStorage.setItem(CHAVE_ITENS, JSON.stringify(listaDeItens));
  } catch (erro) {
    console.error("Não foi possível salvar os itens:", erro);

    if (typeof mostrarMensagem === "function") {
      mostrarMensagem("Não foi possível salvar os dados no navegador.", "erro");
    }
  }
}

function carregarItens() {
  try {
    const texto = localStorage.getItem(CHAVE_ITENS);
    if (!texto) return null;

    const dados = JSON.parse(texto);
    if (!Array.isArray(dados)) {
      throw new Error("O conteúdo salvo não é uma lista de itens.");
    }

    return dados;
  } catch (erro) {
    console.error("Não foi possível carregar os itens:", erro);
    return null;
  }
}

function lerCookie(nome) {
  const cookies = document.cookie.split("; ");

  for (const cookie of cookies) {
    const [chave, ...resto] = cookie.split("=");

    if (chave === nome) {
      return decodeURIComponent(resto.join("="));
    }
  }

  return null;
}

function gravarCookie(nome, valor, dias) {
  const dataExpiracao = new Date();
  dataExpiracao.setTime(dataExpiracao.getTime() + dias * 24 * 60 * 60 * 1000);

  document.cookie = `${nome}=${encodeURIComponent(valor)}; expires=${dataExpiracao.toUTCString()}; path=/; SameSite=Lax`;
}
