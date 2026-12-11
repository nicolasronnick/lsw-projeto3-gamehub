
// Exibe mensagens na tela
function mostrarMensagem(texto, tipo = "info") {
    mensagem.textContent = texto;
    mensagem.className = `mensagem mensagem--${tipo}`;
}

// Cria um botão
function criarBotao(texto, acao, classe) {
    const botao = document.createElement("button");

    botao.textContent = texto;
    botao.dataset.acao = acao;
    botao.className = classe;

    return botao;
}

// Cria um card para cada jogo
function criarCard(item) {
    const card = document.createElement("article");

    card.className = "card";
    card.dataset.id = item.id;
    card.dataset.categoria = item.genero;

    const titulo = document.createElement("h3");
    titulo.textContent = item.nome;

    const informacoes = document.createElement("p");
    informacoes.textContent = `${item.desenvolvedora} • ${item.ano}`;

    const genero = document.createElement("p");
    genero.textContent = `Gênero: ${item.genero}`;

    const botaoAlternar = criarBotao(
        item.favorito ? "Desfavoritar" : "Favoritar",
        "alternar",
        "btn-favorito"
    );

    const botaoRemover = criarBotao(
        "Remover",
        "remover",
        "btn-remover"
    );

    card.append(
        titulo,
        informacoes,
        genero,
        botaoAlternar,
        botaoRemover
    );

    card.classList.toggle("card--marcado", item.favorito);

    return card;
}

// Renderiza os cards na lista
function renderizar(dados) {
    lista.replaceChildren();

    dados.forEach(item => {
        const card = criarCard(item);
        lista.appendChild(card);
    });

    aplicarFiltros();
}

// R06 - Evento único de clique na lista
lista.addEventListener("click", function(event) {

    const botao = event.target.closest("button");

    if (!botao || !lista.contains(botao)) {
        return;
    }

    const card = botao.closest(".card");

    if (!card) {
        return;
    }

    const id = Number(card.dataset.id);
    const acao = botao.dataset.acao;

    // Remove o jogo
    if (acao === "remover") {

        itens = itens.filter(item => item.id !== id);

        mostrarMensagem(
            "Jogo removido com sucesso!",
            "sucesso"
        );

    }

    // Alterna o favorito
    else if (acao === "alternar") {

        const item = itens.find(item => item.id === id);

        if (item) {
            item.favorito = !item.favorito;

            mostrarMensagem(
                item.favorito
                    ? "Jogo adicionado aos favoritos!"
                    : "Jogo removido dos favoritos!",
                "sucesso"
            );
        }

    } else {
        return;
    }

    salvarItens(itens);
    renderizar(itens);
});
