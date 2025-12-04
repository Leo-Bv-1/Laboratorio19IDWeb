document.getElementById("buscarBtn").addEventListener("click", buscarPokemon);

async function buscarPokemon() {
    const input = document.getElementById("pokemonInput").value.toLowerCase();
    const errorMsg = document.getElementById("errorMsg");
    const card = document.getElementById("pokemonCard");
    const statsList = document.getElementById("statsList");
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
        statsList.innerHTML = "";
        data.stats.forEach(s => {
            const li = document.createElement("li");
            li.textContent = `${s.stat.name}: ${s.base_stat}`;
            statsList.appendChild(li);
        });
        card.style.display = "block";
    } catch (error) {
        card.style.display = "none";
        errorMsg.textContent = "No se encontró el Pokémon.";
    }
}
