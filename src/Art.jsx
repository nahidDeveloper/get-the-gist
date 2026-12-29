// One bold drawing per category, on a 100 x 100 grid.
const SHAPES = {
  'stuff': (
    <>
      <path d="M50 8C24 8 6 28 5 52c6-7 16-7 22 0 6-8 17-8 23 0 6-8 17-8 23 0 6-7 16-7 22 0C94 28 76 8 50 8Z"/><path d="M50 50v32a9 9 0 0 1-18 0" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round"/>
    </>
  ),
  'outdoors': (
    <>
      <path d="M88 8C40 8 10 28 12 62c1 12 7 20 14 24C44 50 60 38 74 30 58 46 44 62 36 90c32 4 56-20 52-82Z"/><path d="m31 80-13 17" stroke="currentColor" strokeWidth="7" strokeLinecap="round"/>
    </>
  ),
  'whos-who': (
    <>
      <circle cx="50" cy="29" r="22"/><path d="M8 98c0-28 18-42 42-42s42 14 42 42Z"/>
    </>
  ),
  'caught-doing': (
    <>
      <path d="M60 2 14 58h28L34 98l50-60H54Z"/>
    </>
  ),
  'far-and-wide': (
    <>
      <path fillRule="evenodd" d="M50 4a46 46 0 1 0 0 92 46 46 0 0 0 0-92Zm-4 11v30H31c1-15 7-26 15-30Zm8 0c8 4 14 15 15 30H54ZM27 21c-3 6-5 14-5 24h-9c1-10 7-19 14-24Zm46 0c7 5 13 14 14 24h-9c0-10-2-18-5-24ZM13 54h9c0 9 2 17 5 24-7-5-13-14-14-24Zm18 0h15v31c-8-5-14-16-15-31Zm23 0h15c-1 15-7 26-15 31Zm24 0h9c-1 10-7 19-14 24 3-7 5-15 5-24Z"/>
    </>
  ),
  'mixed-bag': (
    <>
      <path fillRule="evenodd" d="M20 6h60a14 14 0 0 1 14 14v60a14 14 0 0 1-14 14H20A14 14 0 0 1 6 80V20A14 14 0 0 1 20 6Zm8 14a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm44 0a8 8 0 1 0 0 16 8 8 0 0 0 0-16ZM50 42a8 8 0 1 0 0 16 8 8 0 0 0 0-16ZM28 64a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm44 0a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z"/>
    </>
  ),
};

export default function Art({ id }) {
  return (
    <svg className="art" viewBox="0 0 100 100" aria-hidden="true">
      {SHAPES[id]}
    </svg>
  );
}
