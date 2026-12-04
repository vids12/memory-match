import { useEffect, useState } from 'react'
import { createDeck, flipCard, getWaiting, hideUnmatched } from './deck.js'
import Card from './Card.jsx'
import './App.css'

function App() {
  const [cards, setCards] = useState(createDeck)
  // Unlike "waiting cards", the move count can't be derived from `cards`:
  // it's history, and the cards only know the present. So it's real state.
  const [moves, setMoves] = useState(0)

  // A plain number, so the effect below only re-runs when it really changes.
  const waitingCount = getWaiting(cards).length

  // Derived, like waitingCount: "won" is just a fact about the cards.
  const hasWon = cards.every((card) => card.isMatched)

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
    const next = flipCard(cards, id)

    // flipCard returns the SAME array for ignored clicks (already face-up,
    // board locked, ...), so a different array means the click really counted.
    if (next === cards) return

    setCards(next)

    // A move = turning over a SECOND card. If one card was already waiting
    // before this click, this click completes the pair.
    if (getWaiting(cards).length === 1) {
      setMoves((m) => m + 1)
    }
  }

  function handleRestart() {
    setCards(createDeck()) // safe here: an event handler, not the render body
    setMoves(0)
  }

  return (
    <main>
      <h1>Memory Match</h1>
      <p>Moves: {moves}</p>
      <div className="board">
        {cards.map((card) => (
          <Card
            key={card.id}
            card={card}
            onClick={() => handleCardClick(card.id)}
          />
        ))}
      </div>
      {hasWon && (
        <p className="win" role="status">
          🎉 You won in {moves} moves!
        </p>
      )}
      <button className="restart" onClick={handleRestart}>
        {hasWon ? 'Play again' : 'Restart'}
      </button>
    </main>
  )
}

export default App
