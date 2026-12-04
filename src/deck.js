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
