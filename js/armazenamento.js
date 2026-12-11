const CHAVE_ITENS = "itens";

function salvarItens(listaDeItens) {
  try {
    localStorage.setItem(CHAVE_ITENS, JSON.stringify(listaDeItens));
  } catch (erro) {
    console.error("Não foi possível salvar os itens:", erro);
    mostrarMensagem("Não foi possível salvar os dados no navegador.", "erro");
  }
}

function carregarItens() {
  try {
    const texto = localStorage.getItem(CHAVE_ITENS);
    if (!texto) return null;
    return JSON.parse(texto);
  } catch (erro) {
    console.error("Não foi possível carregar os itens:", erro);
    return null;
  }
}