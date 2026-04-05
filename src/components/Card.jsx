import React from "react";
import "./Card.css";

const Card = ({ character }) => {
  const getStatusColor = (status) => {
    if (status === "Alive") return "#55cc44";
    if (status === "Dead") return "#d63d2e";
    return "#9e9e9e";
  };

  return (
    <div className="flip-card">
      <div className="flip-card-inner">
        <div className="flip-card-front">
          <img src={character.image} alt={character.name} />
        </div>

        <div className="flip-card-back">
          <h2>{character.name}</h2>

          <p>
            <span
              className="status-icon"
              style={{ backgroundColor: getStatusColor(character.status) }}
            ></span>
            {character.status} - {character.species}
          </p>

          <p>Gender: {character.gender}</p>
          <p>Origin: {character.origin.name}</p>
          <p>Last active location: {character.location.name}</p>
        </div>
      </div>
    </div>
  );
};

export default Card;
