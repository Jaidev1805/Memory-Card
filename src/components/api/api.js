async function getPokemon() {
    try {
        const response = await fetch("https://pokeapi.co/api/v2/pokemon/?limit=10");
        const data = await response.json();
        console.log(data);
        return data.results;
    } catch (error) {
        console.error("Error:", error);
    }
}

export default getPokemon;