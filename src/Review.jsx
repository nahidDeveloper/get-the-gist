import { useEffect, useState } from 'react';

export default function Review({ category, results, timeUp, onAgain, onChange }) {
  const [cards, setCards] = useState(results);
  // When time runs out mid-tap, ignore the buttons briefly so nobody skips past the review.
  const [locked, setLocked] = useState(timeUp);
  useEffect(() => {
    const id = setTimeout(() => setLocked(false), 900);
    return () => clearTimeout(id);
  }, []);
  const correct = cards.filter((c) => c.correct).length;

  // Tapping a card fixes a mistake, such as a skip that should have counted.
  const flip = (i) => setCards(cards.map((c, n) => (n === i ? { ...c, correct: !c.correct } : c)));

  return (
    <main className="review" style={{ '--c': category.colour }}>
      <header>
        <h1>{timeUp ? `Time's up: ${category.name}` : category.name}</h1>
        <p className="score">
          <strong>{correct}</strong> correct, {cards.length - correct} skipped
        </p>
      </header>
      <div className="results">
        <p>Tap a card to change it</p>
        <ul>
          {cards.map((c, i) => (
            <li key={i}>
              <button aria-pressed={c.correct} onClick={() => flip(i)}>
                <span>{c.word}</span>
                <small>{c.correct ? 'Correct' : 'Skipped'}</small>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <footer>
        <button className="plain" disabled={locked} onClick={onChange}>Change topic</button>
        <button className="solid" disabled={locked} onClick={onAgain}>Next round</button>
      </footer>
    </main>
  );
}
