import { useEffect, useRef, useState } from 'react';
import Card from './Card.jsx';
import { drawWord, markSeen } from './seen.js';
import { clock, useCountdown } from './timer.js';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function Deck({ category, seconds, onEnd }) {
  // `next` sits underneath, ready for when the current card leaves.
  const [{ word, next, results }, setDeck] = useState(() => {
    const first = drawWord(category);
    return { word: first, next: drawWord(category, [first]), results: [] };
  });
  const [x, setX] = useState(0);
  const [flying, setFlying] = useState([]);
  const [paused, setPaused] = useState(false);
  // The card on screen when time runs out counts as skipped; it can be changed in the review.
  const left = useCountdown(seconds, paused, () => onEnd([...results, { word, correct: false }], true));
  const drag = useRef(null);
  const flightId = useRef(0);

  useEffect(() => markSeen(category, word), [category, word]);

  // Stop the phone going to sleep mid-round, where the browser supports it.
  useEffect(() => {
    let lock;
    let over = false;
    navigator.wakeLock?.request('screen').then(
      (l) => (over ? l.release() : (lock = l)),
      () => {},
    );
    return () => {
      over = true;
      lock?.release();
    };
  }, []);

  // Skipped cards leave to the left, correct ones to the right.
  function answer(correct, from = 0) {
    setX(0);
    // A copy flies away while the new word is already in play, so fast play never waits.
    if (!reducedMotion()) {
      const to = (correct ? 1 : -1) * window.innerWidth * 1.3;
      const flight = { id: ++flightId.current, word, from, to };
      setFlying((f) => [...f, flight]);
    }
    setDeck({ word: next, next: drawWord(category, [word, next]), results: [...results, { word, correct }] });
  }

  useEffect(() => {
    const onKey = (e) => {
      if (paused) return;
      if (e.key === 'ArrowRight') answer(true);
      if (e.key === 'ArrowLeft') answer(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  function onPointerDown(e) {
    if (paused || drag.current || e.button || e.target.closest('button')) return;
    drag.current = { id: e.pointerId, startX: e.clientX, time: e.timeStamp, moved: false };
  }

  function onPointerMove(e) {
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    const dx = e.clientX - d.startX;
    if (!d.moved) {
      if (Math.abs(dx) < 8) return;
      d.moved = true;
      e.currentTarget.setPointerCapture(d.id);
    }
    setX(dx);
  }

  function onPointerEnd(e) {
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    drag.current = null;
    if (!d.moved) return;
    const dx = e.clientX - d.startX;
    const flick = Math.abs(dx) > 30 && Math.abs(dx) / (e.timeStamp - d.time) > 0.4;
    const far = Math.abs(dx) > window.innerWidth * 0.22;
    if (e.type === 'pointerup' && (flick || far)) answer(dx > 0, dx);
    else setX(0);
  }

  return (
    <section
      className="deck"
      style={{ '--c': category.colour }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
    >
      <Card category={category} word={next} aria-hidden="true" />
      <Card category={category} word={word} x={x} aria-live="polite" data-current="" />
      {flying.map((f) => (
        <Card
          key={f.id}
          category={category}
          word={f.word}
          x={f.from}
          flyTo={f.to}
          onGone={() => setFlying((all) => all.filter((o) => o.id !== f.id))}
          aria-hidden="true"
        />
      ))}
      {paused && (
        <button className="paused" onClick={() => setPaused(false)}>
          Paused
          <small>Tap to carry on</small>
        </button>
      )}
      <div className="top">
        <span>{results.filter((r) => r.correct).length} correct</span>
        {seconds > 0 && (
          <button
            className={left <= 5 ? 'time low' : 'time'}
            onClick={() => setPaused(!paused)}
            aria-label={`${left} seconds left. ${paused ? 'Carry on' : 'Pause'}`}
          >
            {clock(left)}
          </button>
        )}
        <button className="end" onClick={() => onEnd(results, false)}>End round</button>
      </div>
      <div className="actions">
        <button className="plain" disabled={paused} onClick={() => answer(false)}>Skip</button>
        <button className="solid" disabled={paused} onClick={() => answer(true)}>Correct</button>
      </div>
    </section>
  );
}
