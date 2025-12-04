async function obtenerDatosPikachu() {
    try {
        const res = await fetch("https://pokeapi.co/api/v2/pokemon/pikachu");
        if (!res.ok) {
            throw new Error("No se pudo obtener el Pokémon");
        }
        const data = await res.json();
        console.log("Pikachu altura y peso");
        console.log("Altura:", data.height);
        console.log("Peso:", data.weight);
    } catch (error) {
        console.error("Error:", error.message);
    }
}
obtenerDatosPikachu();
