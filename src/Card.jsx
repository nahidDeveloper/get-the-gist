import { useLayoutEffect, useRef } from 'react';
import Art from './Art.jsx';

// Finds the largest text size where the word fits without breaking.
function fit(card, text) {
  const width = card.clientWidth - 48;
  const height = card.clientHeight - 196;
  let size = Math.min(150, width / 3);
  do {
    text.style.fontSize = `${size}px`;
    size *= 0.94;
  } while (size > 18 && (text.scrollWidth > text.clientWidth + 1 || text.offsetWidth > width || text.offsetHeight > height));
}

export default function Card({ category, word, x = 0, flyTo, onGone, ...rest }) {
  const card = useRef(null);
  const text = useRef(null);

  useLayoutEffect(() => {
    const refit = () => fit(card.current, text.current);
    refit();
    document.fonts.ready.then(() => card.current && refit());
    window.addEventListener('resize', refit);
    return () => window.removeEventListener('resize', refit);
  }, [word]);

  useLayoutEffect(() => {
    if (flyTo === undefined) return;
    const fly = card.current.animate([{ transform: tilt(x) }, { transform: tilt(flyTo) }], {
      duration: 240,
      easing: 'ease-out',
      fill: 'forwards',
    });
    fly.onfinish = onGone;
    return () => fly.cancel();
    // A flying card never changes, so this runs once.
  }, []);

  return (
    <div className="card" ref={card} style={x ? { transform: tilt(x) } : undefined} {...rest}>
      <Art id={category.id} />
      <p ref={text}>{word}</p>
    </div>
  );
}

const tilt = (x) => `translateX(${x}px) rotate(${(x / window.innerWidth) * 7}deg)`;
