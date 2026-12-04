import { useState } from 'react'
import { createDeck } from './deck.js'
import Card from './Card.jsx'
import './App.css'

function App() {
  const [cards] = useState(createDeck)

  return (
    <main>
      <h1>Memory Match</h1>
      <div className="board">
        {cards.map((card) => (
          <Card key={card.id} card={card} />
        ))}
      </div>
    </main>
  )
}

export default App
