document.getElementById("buscarBtn").addEventListener("click", buscarPokemon);

async function buscarPokemon() {
    const input = document.getElementById("pokemonInput").value.toLowerCase();
    const errorMsg = document.getElementById("errorMsg");
    const card = document.getElementById("pokemonCard");

    if (!input) {
        errorMsg.textContent = "Ingresa un nombre o ID.";
        card.style.display = "none";
        return;
    }

    try {
        errorMsg.textContent = "";
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${input}`);
        if (!res.ok) throw new Error("No encontrado");
        const data = await res.json();

        document.getElementById("pokemonImg").src =
            data.sprites.other["official-artwork"].front_default;
        document.getElementById("pokemonName").textContent =
            data.name.toUpperCase();

        const tipos = data.types
            .map(t => t.type.name)
            .join(", ");

        document.getElementById("pokemonTypes").textContent = tipos;

        card.style.display = "block";

    } catch (error) {
        card.style.display = "none";
        errorMsg.textContent = "No se encontró el Pokémon.";
    }
}
