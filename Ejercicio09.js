document.getElementById("buscarBtn").addEventListener("click", buscarPokemon);

async function buscarPokemon() {
    const id = document.getElementById("pokemonId").value;
    const errorMsg = document.getElementById("errorMsg");
    const card = document.getElementById("pokemonCard");
    if (!id) {
        errorMsg.textContent = "Ingresa un ID válido.";
        card.style.display = "none";
        return;
    }

    try {
        errorMsg.textContent = "";
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        if (!response.ok) {
            throw new Error("Pokémon no existe");
        }
        const data = await response.json();
        document.getElementById("pokemonImg").src = data.sprites.other["official-artwork"].front_default;
        document.getElementById("pokemonName").textContent = data.name.toUpperCase();
        document.getElementById("pokemonID").textContent = data.id;
        document.getElementById("pokemonWeight").textContent = data.weight;
        document.getElementById("pokemonHeight").textContent = data.height;

        const habilidades = document.getElementById("Abilities");
        habilidades.textContent = data.abilities.map(a => a.ability.name).join(","); 
        card.style.display = "block";
    } catch (error) {
        card.style.display = "none";
        errorMsg.textContent = "No se encontró el Pokémon.";
    }
}
