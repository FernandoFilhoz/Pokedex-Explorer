const input = document.getElementById("input");
const button = document.getElementById("btn");
const pokemonName = document.getElementById("pokemon-name");
const pokemonImage = document.getElementById("pokemon-img");
const pokemonType = document.getElementById("pokemon-type")
const pokemonHeight = document.getElementById("pokemon-height")
const pokemonWeight = document.getElementById("pokemon-weight")
const pokemonId = document.getElementById("pokemon-id")

//BUSCAR POKEMON 
async function  buscarPokemon() {
 const nome = input.value.toLowerCase().trim();

    try {

        const busca = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${nome}`
        );

        if (!busca.ok) {
            throw new Error("Pokémon não encontrado.");
        }

        const data = await busca.json();

        pokemonName.textContent =  data.name.charAt(0).toUpperCase() + data.name.slice(1);

        pokemonImage.src = data.sprites.front_default;

        pokemonImage.alt = data.name;

        const pokeId = String(`#${data.id}`)
        pokemonId.textContent = pokeId.padStart(3, "#")

        pokemonHeight.textContent = `Altura: ${data.height / 10} m`;
        pokemonWeight.textContent = `Peso: ${data.weight / 10} kg`;
        pokemonType.textContent = `Tipo: ${data.types[0].type.name}`;

        
    } catch (error) {
        
        pokemonName.textContent = "Pokémon não encontrado";
        pokemonImage.src = "";
        pokemonType.textContent = "";
        pokemonHeight.textContent = "";
        pokemonWeight.textContent = "";
        pokemonId.textContent = "";
        console.log(error.message);
        
    }
    
    input.value = ''
   
}

//BUSCAR POKE AO ACIONAR A TECLA ENTER
button.addEventListener("click", async (e) => {
buscarPokemon()
});

input.addEventListener("keydown", (e) => {

    if(e.key === "Enter"){

        buscarPokemon();

    }

});