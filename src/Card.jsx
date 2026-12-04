import './Card.css'

function Card({ card, onClick }) {
  const isFaceUp = card.isFlipped || card.isMatched

  const classes = ['card']
  if (isFaceUp) classes.push('card--face-up')
  if (card.isMatched) classes.push('card--matched')

  return (
    <button
      className={classes.join(' ')}
      onClick={onClick}
      aria-label={isFaceUp ? card.emoji : 'Hidden card'}
    >
      {/* To animate a flip, BOTH faces must exist in the DOM at all times and
          the whole card rotates. (Swapping text can't rotate.) The faces are
          decoration; the button's aria-label already describes the card. */}
      <span className="card__inner" aria-hidden="true">
        <span className="card__face card__face--back">?</span>
        <span className="card__face card__face--front">{card.emoji}</span>
      </span>
    </button>
  )
}

export default Card
