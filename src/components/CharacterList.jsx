// CharacterList.jsx
import React from 'react';
import Card from './Card';

const CharacterList = ({ characters }) => {
  if (characters.length === 0) {
    return <p style={{ textAlign: 'center' }}>Downloading...</p>;
  }

  return (
    <div style={gridStyle}>
      {characters.map((char) => (
        <Card 
          key={char.id} 
          character={char} 
        />
      ))}
    </div>
  );
};

const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
  gap: '30px',
  padding: '20px',
  justifyItems: 'center'
};

export default CharacterList;