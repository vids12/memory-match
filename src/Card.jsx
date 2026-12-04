import './Card.css'

// `onClick` is a prop that holds a FUNCTION. The parent decides what a click
// does; the Card only knows "when I'm clicked, call this".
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
      {isFaceUp ? card.emoji : '?'}
    </button>
  )
}

export default Card
