import { useState } from 'react'
import { createDeck, flipCard } from './deck.js'
import Card from './Card.jsx'
import './App.css'

function App() {
  const [cards, setCards] = useState(createDeck)

  function handleCardClick(id) {
    // Functional update: React hands us the LATEST cards as `prev`.
    // Use this form whenever the new state is computed from the old state.
    setCards((prev) => flipCard(prev, id))
  }

  return (
    <main>
      <h1>Memory Match</h1>
      <div className="board">
        {cards.map((card) => (
          <Card
            key={card.id}
            card={card}
            onClick={() => handleCardClick(card.id)}
          />
        ))}
      </div>
    </main>
  )
}

export default App
