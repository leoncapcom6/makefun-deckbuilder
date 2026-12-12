// 18 foes, 9 elites and 3 bosses. Every enemy telegraphs its next move
// as an intent: attack (with the exact number), block, buff or debuff.
// The intent you see is the intent that lands — planning around it is
// the whole game.
const E = (id, name, hp, tier, color, glyph, moves) => ({ id, name, hp, tier, color, glyph, moves });
const atk = (n) => ({ kind: 'attack', n });
const blk = (n) => ({ kind: 'block', n });
const buff = (n) => ({ kind: 'buff', n });
const debuff = (n) => ({ kind: 'debuff', n });
const multi = (n, hits) => ({ kind: 'attack', n, hits });

export const FOES = [
  E('soot-imp', 'Soot Imp', 28, 'foe', '#ff9f43', '♟', [atk(6), atk(8), blk(6)]),
  E('coal-hound', 'Coal Hound', 34, 'foe', '#e55039', '♞', [atk(7), multi(4, 2), atk(9)]),
  E('ash-wraith', 'Ash Wraith', 30, 'foe', '#a4b0be', '☾', [debuff(1), atk(8), atk(10)]),
  E('cinder-monk', 'Cinder Monk', 42, 'foe', '#f6b93b', '♝', [blk(9), atk(9), buff(2)]),
  E('slag-golem', 'Slag Golem', 55, 'foe', '#78e08f', '♜', [atk(11), blk(12), atk(13)]),
  E('ember-bat', 'Ember Bat', 24, 'foe', '#e77f67', '✦', [multi(3, 3), atk(6), debuff(1)]),
  E('pyre-cultist', 'Pyre Cultist', 38, 'foe', '#c44569', '♟', [buff(3), atk(8), atk(12)]),
  E('furnace-rat', 'Furnace Rat', 26, 'foe', '#f19066', '♟', [atk(5), atk(7), multi(3, 2)]),
  E('smoke-serpent', 'Smoke Serpent', 44, 'foe', '#596275', '≋', [debuff(2), atk(10), blk(8)]),
  E('char-knight', 'Char Knight', 58, 'foe', '#3dc1d3', '♞', [atk(12), blk(10), atk(14)]),
  E('grave-lantern', 'Grave Lantern', 32, 'foe', '#f5cd79', '☀', [atk(7), debuff(1), atk(11)]),
  E('kiln-spider', 'Kiln Spider', 36, 'foe', '#786fa6', '✕', [multi(4, 2), debuff(1), atk(9)]),
  E('ash-archer', 'Ash Archer', 33, 'foe', '#63cdda', '➤', [atk(9), atk(7), buff(2)]),
  E('molten-slime', 'Molten Slime', 48, 'foe', '#e15f41', '●', [atk(8), blk(10), atk(12)]),
  E('soot-giant', 'Soot Giant', 72, 'foe', '#574b90', '♜', [atk(15), atk(11), blk(14)]),
  E('cinder-witch', 'Cinder Witch', 40, 'foe', '#b71540', '☾', [debuff(2), atk(11), buff(2)]),
  E('ember-duelist', 'Ember Duelist', 46, 'foe', '#fa983a', '⚔', [multi(5, 2), atk(12), blk(8)]),
  E('ash-priest', 'Ash Priest', 50, 'foe', '#d1d8e0', '✚', [blk(12), buff(3), atk(13)]),
];

export const ELITES = [
  E('cinder-choir', 'THE CINDER CHOIR', 96, 'elite', '#ff4d6d', '♪', [multi(6, 2), debuff(2), atk(16), buff(3)]),
  E('iron-warden', 'Iron Warden', 110, 'elite', '#778ca3', '♜', [atk(16), blk(18), atk(20)]),
  E('foxfire-matron', 'Foxfire Matron', 88, 'elite', '#fd79a8', '✦', [multi(5, 3), atk(14), debuff(2)]),
  E('grave-smith-ghost', 'Ghost of the Grave Smith', 104, 'elite', '#fdcb6e', '⚒', [blk(16), atk(18), buff(3)]),
  E('soot-dragon-whelp', 'Soot Dragon Whelp', 92, 'elite', '#6c5ce7', '♞', [atk(15), multi(7, 2), debuff(1)]),
  E('pyre-inquisitor', 'Pyre Inquisitor', 98, 'elite', '#d63031', '✜', [debuff(2), atk(17), atk(13)]),
  E('ashen-colossus', 'Ashen Colossus', 128, 'elite', '#636e72', '⬢', [atk(19), blk(20), atk(23)]),
  E('ember-oracle', 'Ember Oracle', 90, 'elite', '#a29bfe', '◉', [buff(4), multi(6, 2), atk(16)]),
  E('kiln-king', 'The Kiln King', 116, 'elite', '#e17055', '♛', [atk(18), debuff(2), multi(8, 2)]),
];

export const BOSSES = [
  E('ashen-throne', 'THE ASHEN THRONE', 190, 'boss', '#ff2e63', '♛', [atk(20), multi(9, 2), debuff(2), atk(26), blk(24)]),
  E('world-kiln', 'THE WORLD KILN', 210, 'boss', '#f39c12', '⬢', [blk(26), atk(22), multi(8, 3), buff(4), atk(28)]),
  E('first-flame', 'THE FIRST FLAME', 175, 'boss', '#00d2ff', '☀', [debuff(3), multi(10, 2), atk(24), buff(5), atk(30)]),
];

export const ALL_ENEMIES = [...FOES, ...ELITES, ...BOSSES];
export const enemyById = (id) => ALL_ENEMIES.find((e) => e.id === id);

// The intent badge is the most important pixel on screen: icon, exact
// number, and a plain-English word under it.
export function intentLabel(move) {
  if (move.kind === 'attack') return move.hits ? `⚔ ${move.n}×${move.hits}` : `⚔ ${move.n}`;
  if (move.kind === 'block') return `🛡 ${move.n}`;
  if (move.kind === 'buff') return `▲ STR +${move.n}`;
  return `▼ WEAK ${move.n}`;
}
export function intentWord(move) {
  return { attack: 'ATTACKS', block: 'BLOCKS', buff: 'GROWS STRONGER', debuff: 'WEAKENS YOU' }[move.kind];
}
