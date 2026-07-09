let favoritos = [];

if (localStorage.getItem("favoritos")) {
    favoritos = JSON.parse(localStorage.getItem("favoritos"));
}

mostrarFavoritos();

function buscarPokemon() {

    let input = document.getElementById("nomePokemon");

    let nome = input.value;

    nome = nome.toLowerCase();

    fetch("https://pokeapi.co/api/v2/pokemon/" + nome)

        .then(function (resposta) {
            
            if (resposta.ok) {
                return resposta.json();
            } else {
                console.error("Erro");
            }

        })

        .then(function (pokemon) {

            let imagem = pokemon.sprites.front_default;

            let tipo = pokemon.types[0].type.name;

            document.getElementById("resultado").innerHTML =

                "<h2>" + pokemon.name + "</h2>" +

                "<img src='" + imagem + "'>" +

                "<p>Tipo: " + tipo + "</p>" +

                "<button onclick=\"favoritar('" + pokemon.name + "','" + imagem + "','" + tipo + "')\">Favoritar</button>";

            input.value = "";
            input.focus();

        })

        .catch(function () {

            alert("Pokémon não encontrado!");

            input.value = "";
            input.focus();

        });

}

function favoritar(nome, imagem, tipo) {

    if (favoritos.length >= 6) {

        alert("Só pode salvar 6 pokémons.");

        return;

    }

    let pokemon = {

        nome: nome,

        imagem: imagem,

        tipo: tipo

    };

    favoritos.push(pokemon);

    localStorage.setItem("favoritos", JSON.stringify(favoritos));

    mostrarFavoritos();

}

function mostrarFavoritos() {

    let div = document.getElementById("favoritos");

    div.innerHTML = "";

    for (let i = 0; i < favoritos.length; i++) {

        div.innerHTML +=

            "<h3>" + favoritos[i].nome + "</h3>" +

            "<img src='" + favoritos[i].imagem + "'>" +

            "<p>Tipo: " + favoritos[i].tipo + "</p>" +

            "<button onclick='removerPokemon(" + i + ")'>Remover</button>" +

            "<hr>";

    }

}

function removerPokemon(indice) {

    favoritos.splice(indice, 1);

    localStorage.setItem("favoritos", JSON.stringify(favoritos));

    mostrarFavoritos();

}


