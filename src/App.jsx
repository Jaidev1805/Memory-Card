import Gameboard from "./components/gameboard";
import { useState } from "react";
import "./App.css";
import Score from "./components/score.jsx";

function App() {
    const [pokemons, setPokemons] = useState([]);
    const [score, setScore] = useState(0);
    const [bestScore, setBestScore] = useState(0);
    const [clickedCards, setClickedCards] = useState([]);
    const [lastScore, setLastScore] = useState(0);
    const [isGameOverModalOpen, setIsGameOverModalOpen] = useState(false);
    
    function handleCardClick(cardId) {
        if (clickedCards.includes(cardId)) {
            setLastScore(score);
            setBestScore((currentBestScore) => Math.max(currentBestScore, score));
            setScore(0);
            setClickedCards([]);
            setIsGameOverModalOpen(true);
            return;
        }

        const nextScore = score + 1;
        setScore(nextScore);
        setBestScore((currentBestScore) => Math.max(currentBestScore, nextScore));
        setClickedCards((currentClickedCards) => [...currentClickedCards, cardId]);

    };

    return (
        <>
        <h1 className="title">Memory Game</h1>
        <hr />
        <Score score={score} bestscore={bestScore}/>
        <Gameboard pokemons={pokemons} setPokemons={setPokemons} onCardClick={handleCardClick} />
        {isGameOverModalOpen && (
            <div className="modal-overlay">
                <div className="modal">
                    <h2>Game Over</h2>
                    <p>You clicked the same card twice.</p>
                    <p>Your score was {lastScore}.</p>
                    <button
                        type="button"
                        className="modal-button"
                        onClick={() => setIsGameOverModalOpen(false)}
                    >
                        Play Again
                    </button>
                </div>
            </div>
        )}
        </>
    );
}

export default App;
