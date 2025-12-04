document.addEventListener("DOMContentLoaded", cargarPokemones);

async function cargarPokemones() {
    const contenedor = document.getElementById("contenedor");
    const listaPokemones = [];

    for (let i = 1; i <= 10; i++) {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${i}`);
        const data = await res.json();
        listaPokemones.push(data);
    }
    listaPokemones.forEach(pokemon => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = `
            <img src="${pokemon.sprites.front_default}">
            <h3>${pokemon.name.toUpperCase()}</h3>
            <p><strong>ID:</strong> ${pokemon.id}</p>
        `;
        contenedor.appendChild(card);
    });
}
