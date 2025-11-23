let cardContainer = document.querySelector(".card-container");
let btnBusca = document.querySelector("#botao-busca");
let campoBusca = document.querySelector("#campo-busca");
let dados = [];

btnBusca.addEventListener("click", iniciarBusca);

async function iniciarBusca() {
  // Limpa os cards antigos antes de uma nova busca
  if (dados.length > 0) {
    try {
        let resposta = await fetch("data.json");
        dados = await resposta.json();
    } catch (error) {
        console.error("Erro ao carregar os dados:", error);
        return;
    }
  }
  cardContainer.innerHTML = "";

  let termoBusca = campoBusca.value.toLowerCase();

  let resposta = await fetch(
    "data.json");
  dados = await resposta.json();

  let dadosFiltrados = dados.filter(item => {
    return item.nome.toLowerCase().includes(termoBusca);
  });

  exibirCards(dadosFiltrados);
}

function exibirCards(dados) {
    for (let item of dados) { // A variável 'item' representa cada objeto (cidade) do array
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${item.nome}</h2>  
        <p>${item.descriçao}</p>
        <a href="${item.link}" target="_blank">Conheça mais</a>
        `;
        cardContainer.appendChild(article);
    }
}