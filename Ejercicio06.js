async function mostrarSpriteCharizard() {
  try {
        const res = await fetch("https://pokeapi.co/api/v2/pokemon/charizard");
        if (!res.ok) {
            throw new Error("No se pudo obtener el Pokémon");
        }
        const data = await res.json();
        console.log("URL del sprite front_default de Charizard:");
        console.log(data.sprites.front_default);
    } catch (error) {
        console.error("Error:", error.message);
    }
}
mostrarSpriteCharizard();
