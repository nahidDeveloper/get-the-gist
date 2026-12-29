// Remembers which words have come up on this phone, so none repeat
// until a category runs out.
const KEY = 'gist-seen';
let seen = {};
try {
  seen = JSON.parse(localStorage.getItem(KEY)) || {};
} catch {
  // Storage can be blocked; the game still works without it.
}

export function markSeen(category, word) {
  const words = (seen[category.id] ||= []);
  if (!words.includes(word)) words.push(word);
  try {
    localStorage.setItem(KEY, JSON.stringify(seen));
  } catch {
    // As above.
  }
}

export function drawWord(category, avoid = []) {
  const fresh = category.words.filter((w) => !avoid.includes(w));
  let left = fresh.filter((w) => !seen[category.id]?.includes(w));
  if (!left.length) {
    seen[category.id] = [];
    left = fresh;
  }
  return left[Math.floor(Math.random() * left.length)];
}
