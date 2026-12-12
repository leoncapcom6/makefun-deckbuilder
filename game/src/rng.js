// Deterministic seeded random number generator (mulberry32).
// Every run, map and screenshot in ASHDECK derives from one seed, so a
// given seed always deals the same deck, map and enemy intents.
export function makeRng(seed) {
  let state = (seed >>> 0) || 1;
  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    next,
    int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)),
    pick: (arr) => arr[Math.floor(next() * arr.length)],
    chance: (p) => next() < p,
    shuffle(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(next() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    },
    sample(arr, n) {
      return this.shuffle(arr).slice(0, n);
    },
  };
}

// Screenshot staging and shared runs pin the seed in the URL (?seed=N),
// so the exact same run can be replayed or re-rendered byte for byte.
export function seedFromQuery() {
  const q = new URLSearchParams(location.search);
  const raw = parseInt(q.get('seed') || '1207', 10);
  return Number.isFinite(raw) ? raw : 1207;
}
