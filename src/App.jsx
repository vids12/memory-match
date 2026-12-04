import { useEffect, useState } from 'react'
import { createDeck, flipCard, getWaiting, hideUnmatched } from './deck.js'
import Card from './Card.jsx'
import './App.css'

function App() {
  const [cards, setCards] = useState(createDeck)

  // A plain number, so the effect below only re-runs when it really changes.
  const waitingCount = getWaiting(cards).length

  // Two unmatched cards face-up means a mismatch (a match would have set
  // isMatched). Wait a moment so the player can see them, then flip them back.
  // A timer is a side effect on the outside world, so it belongs in useEffect.
  useEffect(() => {
    if (waitingCount !== 2) return

    const timerId = setTimeout(() => {
      setCards((prev) => hideUnmatched(prev))
    }, 1000)

    // Cleanup: runs before the effect re-runs and when the component unmounts.
    return () => clearTimeout(timerId)
  }, [waitingCount])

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
