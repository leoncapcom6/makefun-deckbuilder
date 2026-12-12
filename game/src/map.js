// The 15-floor branching map. Floor 15 is always a boss; floors 5 and
// 10 lean elite; shop/rest/event nodes are scattered so every route is
// a real choice between power, safety and ash.
export const NODE_META = {
  fight: { icon: '⚔', label: 'FIGHT', color: '#ff7a2f' },
  elite: { icon: '♛', label: 'ELITE', color: '#ff2e63' },
  shop: { icon: '▣', label: 'SHOP', color: '#ffd166' },
  rest: { icon: '☀', label: 'REST', color: '#2ed573' },
  event: { icon: '?', label: 'EVENT', color: '#b78cff' },
  boss: { icon: '☠', label: 'BOSS', color: '#ff3838' },
};

export function generateMap(rng) {
  const floors = [];
  for (let f = 1; f <= 15; f++) {
    if (f === 15) { floors.push([{ id: '15-0', floor: 15, lane: 1, type: 'boss', next: [] }]); continue; }
    if (f === 1) { floors.push([0, 1, 2].map((lane) => ({ id: `1-${lane}`, floor: 1, lane, type: 'fight', next: [] }))); continue; }
    const lanes = f % 3 === 0 ? 4 : 3;
    const row = [];
    for (let lane = 0; lane < lanes; lane++) {
      let type = 'fight';
      const roll = rng.next();
      if (f === 5 || f === 10) type = roll < 0.55 ? 'elite' : roll < 0.8 ? 'fight' : 'rest';
      else if (f === 14) type = roll < 0.5 ? 'rest' : 'shop';
      else if (roll < 0.14) type = 'elite';
      else if (roll < 0.28) type = 'event';
      else if (roll < 0.38) type = 'shop';
      else if (roll < 0.48) type = 'rest';
      row.push({ id: `${f}-${lane}`, floor: f, lane, type, next: [] });
    }
    // Guarantee each floor offers a choice worth making.
    if (f > 2 && f < 14 && !row.some((n) => n.type !== 'fight')) row[1].type = rng.pick(['event', 'shop', 'rest', 'elite']);
    floors.push(row);
  }
  // Wire edges: each node reaches the nearest lanes on the next floor.
  for (let f = 0; f < 14; f++) {
    const cur = floors[f], nxt = floors[f + 1];
    for (const node of cur) {
      const span = nxt.length === 1 ? [0] : [node.lane - 1, node.lane, node.lane + 1]
        .filter((l) => l >= 0 && l < nxt.length);
      node.next = [...new Set(span.map((l) => nxt[l].id))];
    }
    // No orphan nodes: every next-floor node gets at least one parent.
    for (const target of nxt) {
      if (!cur.some((n) => n.next.includes(target.id))) {
        const parent = cur[Math.min(cur.length - 1, target.lane)];
        parent.next.push(target.id);
      }
    }
  }
  return floors;
}

// Look a node up by its "floor-lane" id when the player clicks it.
export function nodeById(floors, id) {
  for (const row of floors) for (const n of row) if (n.id === id) return n;
  return null;
}
