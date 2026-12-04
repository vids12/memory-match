import './Card.css'

// A component is a function: props in, UI out.
// We destructure `card` out of the props object right in the parameter list.
function Card({ card }) {
  const isFaceUp = card.isFlipped || card.isMatched

  return (
    <button
      className={`card ${isFaceUp ? 'card--face-up' : ''}`}
      // A screen reader shouldn't announce the emoji of a face-down card.
      aria-label={isFaceUp ? card.emoji : 'Hidden card'}
    >
      {isFaceUp ? card.emoji : '?'}
    </button>
  )
}

export default Card
