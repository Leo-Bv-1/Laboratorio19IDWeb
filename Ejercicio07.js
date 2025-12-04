async function listarPrimeros20() {
  try {
        const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
        if (!res.ok) {
            throw new Error("No se pudieron obtener los Pokémon");
        }
        const data = await res.json();
        console.log("Primeros 20 Pokémon:");
        data.results.forEach((pokemon, index) => {
            console.log(`${index + 1}. ${pokemon.name}`);
        });
    } catch (error) {
        console.error("Error:", error.message);
    }
}
listarPrimeros20();
