import { useEffect } from "react";
import getPokemons from "./api/api.js";
import Card from "./card.jsx";
import "../styles/gameboard.css";

function Gameboard({ pokemons, setPokemons, onCardClick }) {
    function handleCardClick(cardId) {
        onCardClick(cardId);

        setPokemons((currentPokemons) => {
            const shuffledPokemons = [...currentPokemons];

            for (let index = shuffledPokemons.length - 1; index > 0; index -= 1) {
                const randomIndex = Math.floor(Math.random() * (index + 1));

                [shuffledPokemons[index], shuffledPokemons[randomIndex]] = [
                    shuffledPokemons[randomIndex],
                    shuffledPokemons[index],
                ];
            }

            return shuffledPokemons;
        });
    }

    useEffect(() => {
        async function loadData() {
            const list = await getPokemons();

            if (!list) {
                return;
            }

            const fullData = await Promise.all(
                list.map((pokemon) => fetch(pokemon.url).then((res) => res.json()))
            );

            setPokemons(fullData);
        }

        loadData();
    }, [setPokemons]);

    return (
        <div className="cards-container">
            {pokemons.map((pokemon) => (
                <Card
                    key={pokemon.id}
                    data={pokemon}
                    onClick={() => handleCardClick(pokemon.id)}
                />
            ))}
        </div>
    );
}

export default Gameboard;
