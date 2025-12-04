async function obtenerPokemon (){
    try {
        num = Math.floor(Math.random()*898)+1;
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${num}`);
        if (!res.ok) {
            throw new Error("No se pudo obtener pokemones.");
        }
        const data = await res.json();
        console.log(`Obtuvo a ${data.name}`);
    }
    catch (error) {
        console.error("Error:", error.message);
    }
}
obtenerPokemon();