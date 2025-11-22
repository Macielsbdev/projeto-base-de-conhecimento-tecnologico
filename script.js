let cardContainer = document.querySelector(".card-container");
let campoBusca = document.querySelector("input");
let botaoBusca = document.querySelector("button");
let dados = [];


async function carregarDados() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
}

function iniciarBusca() {
    const termoBusca = campoBusca.value.trim().toLowerCase();
    
    if (termoBusca === "") {
        renderizarCards(dados);
        return;
    }

    const resultados = dados.filter(dado => 
        dado.name.toLowerCase().includes(termoBusca) || 
        dado.descricao.toLowerCase().includes(termoBusca)
    );
    renderizarCards(resultados);
}

function renderizarCards(dadosParaRenderizar) {
    const iconPlaceholder = document.getElementById("iconPlaceholder");
    
    // Limpar container, mas salvar o ícone antes
    const iconBackup = iconPlaceholder ? iconPlaceholder.cloneNode(true) : null;
    cardContainer.innerHTML = "";
    
    // Re-adicionar o ícone no container
    if (iconBackup) {
        cardContainer.appendChild(iconBackup);
    }
    
    // Se não houver dados, mostra apenas o ícone
    if (!dadosParaRenderizar || dadosParaRenderizar.length === 0) {
        const icon = document.getElementById("iconPlaceholder");
        if (icon) {
            icon.style.display = "flex";
        }
        return;
    }
    
    // Se houver dados, esconde o ícone
    const icon = document.getElementById("iconPlaceholder");
    if (icon) {
        icon.style.display = "none";
    }
    
    // Renderizar os cards
    for (let dado of dadosParaRenderizar) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
             <img src="${dado.logo}" alt="${dado.name} logo" class="logo-linguagem">
             <div class="info-linguagem">
                 <h2>${dado.name}</h2>
                 <p>${dado.ano}</p>
                 <p>${dado.descricao}</p>
                 <a href="${dado.link}" target="_blank">Saiba Mais</a>
             </div>
        `;
        cardContainer.appendChild(article);
    }
}

carregarDados().then(() => {
    renderizarCards(); 
    
    if (botaoBusca) {
        botaoBusca.addEventListener("click", (e) => {
            e.preventDefault(); 
            iniciarBusca(); 
        });
    } else {
        console.error("Erro: Botão de busca não encontrado.");
    }
}).catch(error => {
    console.error("Erro ao carregar os dados:", error);
});