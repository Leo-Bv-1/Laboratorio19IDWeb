let pokemones = [];
let index = 0;
document.addEventListener("DOMContentLoaded", cargarPokemones);
document.getElementById("nextBtn").addEventListener("click", mostrarSiguiente);
document.getElementById("prevBtn").addEventListener("click", mostrarAnterior);
async function cargarPokemones() {
    for (let i = 1; i <= 12; i++) {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${i}`);
        const data = await res.json();
        pokemones.push(data);
    }

    mostrarGrupo();
}
function mostrarGrupo() {
    const container = document.getElementById("pokemonContainer");
    container.innerHTML = ""; 

    const grupo = pokemones.slice(index, index + 3);
    grupo.forEach(p => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${p.sprites.front_default}">
            <h3>${p.name.toUpperCase()}</h3>
            <p><strong>ID:</strong> ${p.id}</p>
        `;

        container.appendChild(card);
    });
}
function mostrarSiguiente() {
    if (index + 3 < pokemones.length) {
        index += 3;
        mostrarGrupo();
    }
}
function mostrarAnterior() {
    if (index - 3 >= 0) {
        index -= 3;
        mostrarGrupo();
    }
}
