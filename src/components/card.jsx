import "../styles/card.css"

function Card({ data, onClick }) {
    return (
        <div className="card" onClick={onClick}>
            <img src={data.sprites.other["official-artwork"].front_default} alt={data.name} />
            <div className="card-data">
                <h4>{data.name.charAt(0).toUpperCase() + data.name.slice(1)}</h4>
            </div>
        </div>
    );
}

export default Card;
