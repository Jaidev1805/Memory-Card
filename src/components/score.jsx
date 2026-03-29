import "../styles/score.css";

function Score({ score, bestscore }) {
    return (
        <>
        <div className="score">
            <h2>Score: {score}</h2>
        </div>
        <div className="score">
            <h2>Best Score: {bestscore}</h2>
        </div>
        </>
    );
}

export default Score;
