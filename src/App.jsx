import React, { useEffect, useState } from "react";
import Card from "./components/Card";

function App() {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    fetch("https://rickandmortyapi.com/api/character")
      .then((res) => res.json())
      .then((data) => setCharacters(data.results));
  }, []);

  return (
    <div>
      <div style={containerStyle}>
        {characters.map((char) => (
          <Card key={char.id} character={char} />
        ))}
      </div>
    </div>
  );
}

const containerStyle = {
  margin: "auto",
  width: "1300px",
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
  gap: "20px",
};

export default App;
