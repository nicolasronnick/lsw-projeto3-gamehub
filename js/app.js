formulario.addEventListener("submit", (event) => {
  event.preventDefault();

  const titulo = campoTitulo.value.trim();
  const estudio = campoEstudio.value.trim();
  const notaTexto = campoNota.value.trim();
  const plataforma = campoPlataforma.value.trim();

  if (!titulo) {
    mostrarMensagem("Preencha o título do jogo.", "erro");
    return;
  }

  if (!estudio) {
    mostrarMensagem("Preencha o estúdio do jogo.", "erro");
    return;
  }

  if (notaTexto === "") {
    mostrarMensagem("Informe a nota do jogo (de 0 a 10).", "erro");
    return;
  }

  const nota = Number(notaTexto);

  if (Number.isNaN(nota) || nota < 0 || nota > 10) {
    mostrarMensagem("A nota precisa ser um número entre 0 e 10.", "erro");
    return;
  }

  if (!plataforma) {
    mostrarMensagem("Escolha a plataforma do jogo.", "erro");
    return;
  }

  const novoJogo = {
    id: Date.now(),
    titulo,
    estudio,
    nota,
    plataforma,
    favorito: false,
  };

  itens.push(novoJogo);
  salvarItens(itens);
  renderizar(itens);
  formulario.reset();
  mostrarMensagem(
    `O jogo "${titulo}" foi adicionado à sua biblioteca!`,
    "sucesso"
  );
});
