const NOMES_GENEROS = {
    acao: "Ação",
    aventura: "Aventura",
    rpg: "RPG",
    simulacao: "Simulação",
    esporte: "Esporte"
};

// Exibe mensagens na tela
function mostrarMensagem(texto, tipo = "info") {
    mensagem.textContent = texto;
    mensagem.className = `mensagem mensagem--${tipo}`;
}

// Cria um botão
function criarBotao(texto, acao, classe) {
    const botao = document.createElement("button");

    botao.type = "button";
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
    card.classList.toggle("card--marcado", Boolean(item.favorito));

    const capa = document.createElement("div");
    capa.className = `card__capa card__capa--${item.genero}`;

    const iniciais = document.createElement("span");
    iniciais.className = "card__iniciais";
    iniciais.textContent = item.nome
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((palavra) => palavra[0])
        .join("")
        .toUpperCase();

    const selo = document.createElement("span");
    selo.className = "card__selo";
    selo.textContent = "FAVORITO";

    capa.append(iniciais, selo);

    const corpo = document.createElement("div");
    corpo.className = "card__corpo";

    const cabecalho = document.createElement("div");
    cabecalho.className = "card__cabecalho";

    const blocoTitulo = document.createElement("div");

    const titulo = document.createElement("h3");
    titulo.className = "card__titulo";
    titulo.textContent = item.nome;

    const desenvolvedora = document.createElement("p");
    desenvolvedora.className = "card__desenvolvedora";
    desenvolvedora.textContent = item.desenvolvedora;

    blocoTitulo.append(titulo, desenvolvedora);
    cabecalho.append(blocoTitulo);

    const detalhes = document.createElement("div");
    detalhes.className = "card__detalhes";

    const genero = document.createElement("span");
    genero.className = "card__genero";
    genero.textContent = NOMES_GENEROS[item.genero] || item.genero;

    const ano = document.createElement("span");
    ano.textContent = item.ano;

    detalhes.append(genero, ano);

    const acoes = document.createElement("div");
    acoes.className = "card__acoes";

    const botaoAlternar = criarBotao(
        item.favorito ? "Desfavoritar" : "Favoritar",
        "alternar",
        "botao botao--secundario"
    );

    const botaoRemover = criarBotao(
        "Remover",
        "remover",
        "botao botao--remover"
    );

    acoes.append(botaoAlternar, botaoRemover);
    corpo.append(cabecalho, detalhes, acoes);
    card.append(capa, corpo);

    return card;
}

// Renderiza os cards na lista
function renderizar(dados) {
    lista.replaceChildren();

    dados.forEach(item => {
        const card = criarCard(item);
        lista.appendChild(card);
    });

    total.textContent = dados.length;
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
