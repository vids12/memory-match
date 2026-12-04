// Pure game logic: no React in this file, so it's easy to reason about (and test).

const EMOJIS = ['🐶', '🐱', '🦊', '🐼', '🐸', '🦄', '🐙', '🦋']

// Fisher–Yates shuffle: walk backwards, swapping each item with a random
// item at or before it. Every ordering is equally likely.
// (Don't use arr.sort(() => Math.random() - 0.5): it looks right but is biased.)
function shuffle(items) {
  const copy = [...items] // copy first: we never mutate the caller's array
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1)) // random index from 0..i
    ;[copy[i], copy[j]] = [copy[j], copy[i]] // swap
  }
  return copy
}

export function createDeck() {
  // Each emoji appears twice, so every card has exactly one partner.
  const pairs = EMOJIS.flatMap((emoji) => [emoji, emoji])

  const cards = pairs.map((emoji, index) => ({
    id: index, // unique per card; the two 🐶 cards share an emoji but not an id
    emoji,
    isFlipped: false,
    isMatched: false,
  }))

  return shuffle(cards)
}

// "Waiting" cards: face-up but not yet matched. Derived, not stored.
// Exported so both the game logic and the UI use one definition.
export function getWaiting(cards) {
  return cards.filter((card) => card.isFlipped && !card.isMatched)
}

// Flip every face-up, unmatched card back over. Used after a mismatch.
export function hideUnmatched(cards) {
  return cards.map((card) =>
    card.isFlipped && !card.isMatched ? { ...card, isFlipped: false } : card,
  )
}

// Given the current cards and the id the player clicked, return the NEXT cards.
// Pure function: it never modifies `cards`, it builds new objects instead.
// React only notices a change when it sees a different object/array reference,
// so mutating in place (card.isFlipped = true) would silently do nothing.
export function flipCard(cards, id) {
  const clicked = cards.find((card) => card.id === id)

  const waiting = getWaiting(cards)

  // Ignore clicks that make no sense:
  if (clicked.isFlipped || clicked.isMatched) return cards // already face-up
  if (waiting.length >= 2) return cards // two cards are already being compared

  // Returning the SAME array tells React "nothing changed", so no re-render.

  const [other] = waiting // the first flipped card, if any (else undefined)
  const isMatch = other !== undefined && other.emoji === clicked.emoji

  return cards.map((card) => {
    if (card.id === clicked.id) {
      return { ...card, isFlipped: true, isMatched: isMatch }
    }
    if (isMatch && card.id === other.id) {
      return { ...card, isMatched: true }
    }
    return card // untouched cards keep the same object
  })
}
