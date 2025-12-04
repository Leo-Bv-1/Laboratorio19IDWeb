async function obtenerPokemon() {
    const id = prompt("Introduce un ID de Pokémon:");
    try {
        const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);

        if (!respuesta.ok) {
            throw new Error("Pokémon no encontrado");
        }

        const datos = await respuesta.json();
        console.log("Nombre del Pokémon:", datos.name);

    } catch (error) {
        console.error("Error:", error.message);
    }
}
obtenerPokemon();
