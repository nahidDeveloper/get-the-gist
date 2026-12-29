import { useState } from 'react';
import { CATEGORIES } from './words.js';
import Art from './Art.jsx';
import Deck from './Deck.jsx';
import Review from './Review.jsx';
import { MAX_SECONDS, STEP, buzz, clock, loadSeconds, saveSeconds, unlockSound } from './timer.js';

// Home -> a round of one category -> review -> same category again, or back home.
export default function App() {
  const [category, setCategory] = useState(null);
  const [results, setResults] = useState(null); // null while a round is being played
  const [timeUp, setTimeUp] = useState(false);
  const [seconds, setSeconds] = useState(loadSeconds);

  function changeSeconds(by) {
    const n = Math.min(MAX_SECONDS, Math.max(0, seconds + by));
    setSeconds(n);
    saveSeconds(n);
  }

  function start(c) {
    unlockSound();
    setResults(null);
    setCategory(c);
  }

  function endRound(r, ranOut) {
    if (ranOut) buzz();
    if (!r.length) return goHome();
    setTimeUp(ranOut);
    setResults(r);
  }

  function goHome() {
    setResults(null);
    setCategory(null);
  }

  if (category && results) {
    return (
      <Review
        category={category}
        results={results}
        timeUp={timeUp}
        onAgain={() => start(category)}
        onChange={goHome}
      />
    );
  }

  if (category) {
    return <Deck category={category} seconds={seconds} onEnd={endRound} />;
  }

  return (
    <main className="home">
      <header>
        <h1>Get the gist</h1>
        <div className="timer" role="group" aria-label="Round timer">
          <span>Timer</span>
          <button onClick={() => changeSeconds(-STEP)} disabled={seconds === 0} aria-label="Less time">−</button>
          <output>{seconds === 0 ? 'Off' : seconds < 60 ? `${seconds}s` : clock(seconds)}</output>
          <button onClick={() => changeSeconds(STEP)} disabled={seconds === MAX_SECONDS} aria-label="More time">+</button>
        </div>
      </header>
      <div className="bands">
        {CATEGORIES.map((c) => (
          <button key={c.id} id={c.id} style={{ '--c': c.colour }} onClick={() => start(c)}>
            {c.name}
            <Art id={c.id} />
          </button>
        ))}
      </div>
    </main>
  );
}
