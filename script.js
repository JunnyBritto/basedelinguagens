// Espera o conteúdo do HTML ser totalmente carregado antes de executar o script
document.addEventListener("DOMContentLoaded", () => {

    let cardContainer = document.querySelector(".card-container");
    let dados = [];

    // Adiciona um seletor para o campo de busca que deve existir no seu HTML
    let caixaBusca = document.querySelector("#caixa-busca");
    let botaoBusca = document.querySelector("#botao-busca");

    // Adiciona event listeners para acionar a busca
    if (botaoBusca && caixaBusca) {
        // Aciona a busca ao clicar no botão
        botaoBusca.addEventListener("click", buscar);

        // Aciona a busca ao pressionar "Enter" no campo de busca
        caixaBusca.addEventListener("keyup", (event) => {
            if (event.key === "Enter") {
                buscar();
            }
        });
    } else {
        console.error("Elemento com id 'caixa-busca' ou 'botao-busca' não foi encontrado no HTML.");
    }

    async function iniciarBusca() {
        let resposta = await fetch("data.json");
        dados = await resposta.json();
        // Exibe uma mensagem inicial para guiar o usuário
        cardContainer.innerHTML = `<p class="mensagem-feedback">Faça uma busca para começar</p>`;
    }

    function renderizarCards(dadosParaRenderizar) {
        // Limpa o container antes de renderizar os novos cards para não duplicar
        cardContainer.innerHTML = "";

        for (let dado of dadosParaRenderizar) {
            // Adiciona um delay na animação de cada card para um efeito escalonado
            let delay = dadosParaRenderizar.indexOf(dado) * 100;

            let article = document.createElement("article");
            article.classList.add("card");
            article.style.animationDelay = `${delay}ms`;
            article.innerHTML = `
                <h2>${dado.nome}</h2>
                <p>Ano de criação: ${dado.ano}</p>
                <p>${dado.descricao}</p>
                <a href="${dado.link}" target="_blank">Saiba Mais</a>
            `;
            cardContainer.appendChild(article);
        }

        // Se, após a busca, nenhum card for renderizado, exibe a mensagem de "nenhum resultado"
        if (dadosParaRenderizar.length === 0) {
            cardContainer.innerHTML = `<p class="mensagem-feedback">Nenhum resultado encontrado para sua busca.</p>`;
        }
    }

    function buscar() {
        let termoBusca = caixaBusca.value.toLowerCase();
        let dadosFiltrados = dados.filter(dado =>
            dado.nome.toLowerCase().includes(termoBusca) ||
            dado.descricao.toLowerCase().includes(termoBusca)
        );
        renderizarCards(dadosFiltrados);
    }

    // Inicia o carregamento inicial dos dados
    iniciarBusca();

});