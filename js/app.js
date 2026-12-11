formulario.addEventListener("submit", (event) => {
  event.preventDefault();

  const nome = campoTitulo.value.trim();
  const desenvolvedora = campoDesenvolvedora.value.trim();
  const genero = campoGenero.value.trim();
  const anoTexto = campoAno.value.trim();

  if (!nome) {
    mostrarMensagem("Preencha o nome do jogo.", "erro");
    return;
  }

  if (!desenvolvedora) {
    mostrarMensagem("Preencha a desenvolvedora do jogo.", "erro");
    return;
  }

  if (!genero) {
    mostrarMensagem("Escolha o gênero do jogo.", "erro");
    return;
  }

  if (anoTexto === "") {
    mostrarMensagem("Informe o ano do jogo.", "erro");
    return;
  }

  const ano = Number(anoTexto);

  if (Number.isNaN(ano) || ano < 1950 || ano > 2100) {
    mostrarMensagem("Informe um ano entre 1950 e 2100.", "erro");
    return;
  }

  const novoJogo = {
    id: Date.now(),
    nome,
    desenvolvedora,
    genero,
    ano,
    favorito: false,
  };

  itens.push(novoJogo);
  salvarItens(itens);
  renderizar(itens);
  formulario.reset();
  mostrarMensagem(
    `O jogo "${nome}" foi adicionado à sua biblioteca!`,
    "sucesso"
  );
});

function aplicarFiltros() {
  const termo = campoBusca.value.trim().toLowerCase();
  const categoria = filtro.value;
  let visiveis = 0;

  lista.querySelectorAll(".card").forEach((card) => {
    const titulo = card.querySelector(".card__titulo");
    const nome = titulo ? titulo.textContent.toLowerCase() : "";

    const combinaBusca = nome.includes(termo);
    const combinaCategoria =
      categoria === "todos" || card.dataset.categoria === categoria;

    const mostrar = combinaBusca && combinaCategoria;

    card.classList.toggle("oculto", !mostrar);

    if (mostrar) {
      visiveis += 1;
    }
  });

  contador.textContent =
    visiveis === 1 ? "1 jogo encontrado" : `${visiveis} jogos encontrados`;
}

campoBusca.addEventListener("input", aplicarFiltros);
filtro.addEventListener("change", aplicarFiltros);

function iniciar() {
  aplicarPreferencias();
  itens = carregarItens() || ITENS_INICIAIS;
  renderizar(itens);
  darBoasVindas();
}

iniciar();
