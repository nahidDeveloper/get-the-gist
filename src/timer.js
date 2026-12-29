import { useEffect, useRef, useState } from 'react';

// Round length in seconds. 0 means no timer.
export const DEFAULT_SECONDS = 30;
export const STEP = 10;
export const MAX_SECONDS = 300;
const KEY = 'gist-seconds';

export const clock = (s) => (s < 60 ? `${s}` : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`);

export function loadSeconds() {
  try {
    const saved = localStorage.getItem(KEY);
    const n = saved === null ? NaN : Number(saved);
    if (Number.isInteger(n) && n >= 0 && n <= MAX_SECONDS) return n;
  } catch {
    // Storage can be blocked; use the default.
  }
  return DEFAULT_SECONDS;
}

export function saveSeconds(n) {
  try {
    localStorage.setItem(KEY, String(n));
  } catch {
    // As above.
  }
}

// Counts down while not paused, then calls onDone once. Does nothing at 0 seconds.
export function useCountdown(seconds, paused, onDone) {
  const [left, setLeft] = useState(seconds);
  const ms = useRef(seconds * 1000);
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  });

  useEffect(() => {
    if (!seconds || paused) return;
    // Measured against the clock, so it stays right even if the browser delays a tick.
    const end = performance.now() + ms.current;
    const id = setInterval(() => {
      ms.current = Math.max(0, end - performance.now());
      setLeft(Math.ceil(ms.current / 1000));
      if (ms.current === 0) {
        clearInterval(id);
        done.current();
      }
    }, 100);
    return () => clearInterval(id);
  }, [seconds, paused]);

  return left;
}

let audio;

// Phones only allow sound that was unlocked by a tap, so call this when a round starts.
export function unlockSound() {
  try {
    audio ||= new AudioContext();
    audio.resume().catch(() => {});
  } catch {
    // No sound available; the round still ends on screen.
  }
}

export function buzz() {
  navigator.vibrate?.(400);
  if (audio?.state !== 'running') return;
  const tone = audio.createOscillator();
  const volume = audio.createGain();
  tone.type = 'square';
  tone.frequency.value = 220;
  volume.gain.setValueAtTime(0.2, audio.currentTime);
  volume.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.7);
  tone.connect(volume).connect(audio.destination);
  tone.start();
  tone.stop(audio.currentTime + 0.7);
}
