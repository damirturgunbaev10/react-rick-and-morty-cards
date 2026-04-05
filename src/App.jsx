// App.jsx
import React, { useEffect, useState } from 'react';
import CharacterList from './components/CharacterList';

function App() {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    fetch('https://rickandmortyapi.com/api/character')
      .then((res) => res.json())
      .then((data) => setCharacters(data.results))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="App">
      <h1 style={{ textAlign: 'center', color: '#20b2aa' }}>
        Rick and morty characters
      </h1>
      
      <CharacterList characters={characters} />
    </div>
  );
}

export default App;