// The 72-card pool: 24 common, 24 uncommon, 24 rare. Every card can be
// upgraded once at a rest site (the "+" version boosts its numbers).
// Effect vocabulary read by combat.js:
//   dmg/hits  damage per hit      block   block gained
//   draw      cards drawn         energy  energy gained
//   ash       bonus ash on burn   weak    enemy weak stacks
//   vuln      enemy vulnerable    burn    enemy burn stacks (ticks each turn)
//   str       strength            heal    HP restored
//   aoe       damage hits all     self    HP you lose
//   exhaust   card leaves the fight instead of the discard pile
const C = (id, name, cost, rarity, type, icon, fx, note = '') =>
  ({ id, name, cost, rarity, type, icon, fx, note });

export const CARDS = [
  // ---- 24 commons: the everyday firewood ----
  C('strike', 'Ember Strike', 1, 'common', 'attack', '⚔', { dmg: 7 }),
  C('guard', 'Ash Guard', 1, 'common', 'skill', '🛡', { block: 6 }),
  C('ember-toss', 'Ember Toss', 0, 'common', 'attack', '✦', { dmg: 4, ash: 2 }, 'Free, and it pays ash.'),
  C('quick-spark', 'Quick Spark', 0, 'common', 'attack', '⚡', { dmg: 3, draw: 1 }),
  C('kindle-blade', 'Kindle Blade', 1, 'common', 'attack', '🔥', { dmg: 6, burn: 2 }),
  C('ash-shield', 'Ash Shield', 1, 'common', 'skill', '◈', { block: 5, ash: 3 }),
  C('foresee', 'Foresee', 1, 'common', 'skill', '☾', { draw: 2 }),
  C('soot-veil', 'Soot Veil', 1, 'common', 'skill', '≋', { block: 4, weak: 1 }),
  C('omen', 'Omen', 0, 'common', 'skill', '◐', { vuln: 1, draw: 1 }),
  C('iron-stance', 'Iron Stance', 1, 'common', 'skill', '♜', { block: 8 }),
  C('hammer-fall', 'Hammer Fall', 2, 'common', 'attack', '⚒', { dmg: 14 }),
  C('fan-the-flames', 'Fan the Flames', 1, 'common', 'skill', '♨', { burn: 3, aoe: 1 }, 'Burn every enemy.'),
  C('slip-away', 'Slip Away', 1, 'common', 'skill', '➤', { block: 5, draw: 1 }),
  C('coal-snap', 'Coal Snap', 1, 'common', 'attack', '◆', { dmg: 5, hits: 2 }),
  C('warm-hands', 'Warm Hands', 1, 'common', 'skill', '☀', { heal: 4, ash: 2 }),
  C('spark-shower', 'Spark Shower', 1, 'common', 'attack', '✧', { dmg: 4, aoe: 1 }, 'Hits every enemy.'),
  C('char-step', 'Char Step', 0, 'common', 'skill', '↯', { block: 3, ash: 1 }),
  C('heavy-coal', 'Heavy Coal', 2, 'common', 'attack', '⬢', { dmg: 11, weak: 1 }),
  C('banked-fire', 'Banked Fire', 1, 'common', 'skill', '♨', { energy: 1, ash: 2 }, 'Next turn starts hotter.', ),
  C('smoke-bomb', 'Smoke Bomb', 1, 'common', 'skill', '☁', { weak: 2, block: 3 }),
  C('flint-edge', 'Flint Edge', 1, 'common', 'attack', '▲', { dmg: 8, vuln: 1 }),
  C('tinder-box', 'Tinder Box', 0, 'common', 'skill', '▣', { ash: 5 }, 'Pure fuel. Pure ash.'),
  C('second-wind', 'Second Wind', 1, 'common', 'skill', '↻', { block: 4, heal: 3 }),
  C('wild-swing', 'Wild Swing', 1, 'common', 'attack', '✕', { dmg: 11, self: 2 }),

  // ---- 24 uncommons: where combos start ----
  C('pyre-lance', 'Pyre Lance', 2, 'uncommon', 'attack', '♞', { dmg: 16, burn: 3 }),
  C('cinder-wall', 'Cinder Wall', 2, 'uncommon', 'skill', '▦', { block: 14, ash: 4 }),
  C('ash-harvest', 'Ash Harvest', 1, 'uncommon', 'skill', '♧', { ash: 9, draw: 1 }, 'Reap what you burned.'),
  C('double-burn', 'Double Burn', 1, 'uncommon', 'attack', '🔥', { dmg: 6, hits: 2, burn: 1 }),
  C('grave-ward', 'Grave Ward', 1, 'uncommon', 'skill', '✚', { block: 7, heal: 4 }),
  C('oracle-eye', 'Oracle Eye', 1, 'uncommon', 'skill', '◉', { draw: 3, exhaust: 1 }),
  C('slag-hammer', 'Slag Hammer', 2, 'uncommon', 'attack', '⚒', { dmg: 12, vuln: 2 }),
  C('foxfire-dash', 'Foxfire Dash', 1, 'uncommon', 'attack', '✦', { dmg: 7, draw: 1, ash: 2 }),
  C('kindled-rage', 'Kindled Rage', 1, 'uncommon', 'power', '♨', { str: 2 }),
  C('ashen-armor', 'Ashen Armor', 2, 'uncommon', 'power', '🛡', { block: 10, str: 1 }),
  C('ember-rain', 'Ember Rain', 2, 'uncommon', 'attack', '☂', { dmg: 7, aoe: 1, burn: 2 }, 'Hits every enemy.'),
  C('soot-dagger', 'Soot Dagger', 0, 'uncommon', 'attack', '†', { dmg: 5, vuln: 1 }),
  C('furnace-heart', 'Furnace Heart', 2, 'uncommon', 'skill', '♥', { energy: 2, self: 3 }),
  C('charcoal-feast', 'Charcoal Feast', 1, 'uncommon', 'skill', '♣', { heal: 8, exhaust: 1 }),
  C('brand-of-ash', 'Brand of Ash', 1, 'uncommon', 'skill', '✜', { vuln: 3, ash: 3 }),
  C('triple-spark', 'Triple Spark', 1, 'uncommon', 'attack', '⚡', { dmg: 3, hits: 3 }),
  C('smolder', 'Smolder', 1, 'uncommon', 'skill', '≋', { burn: 5 }),
  C('shield-bash', 'Shield Bash', 1, 'uncommon', 'attack', '◈', { dmg: 6, block: 6 }),
  C('ash-step', 'Ash Step', 0, 'uncommon', 'skill', '➤', { draw: 1, ash: 3 }),
  C('molten-grip', 'Molten Grip', 2, 'uncommon', 'attack', '✊', { dmg: 10, weak: 2 }),
  C('bellows', 'Bellows', 1, 'uncommon', 'skill', '♨', { energy: 1, draw: 1 }),
  C('grave-light', 'Grave Light', 1, 'uncommon', 'skill', '☀', { block: 6, heal: 5 }),
  C('cinder-volley', 'Cinder Volley', 2, 'uncommon', 'attack', '✧', { dmg: 5, hits: 3 }),
  C('debt-of-fire', 'Debt of Fire', 0, 'uncommon', 'skill', '◐', { energy: 1, ash: -4 }, 'Borrow against the ash.'),

  // ---- 24 rares: run-defining fire ----
  C('inferno', 'INFERNO', 3, 'rare', 'attack', '🔥', { dmg: 18, aoe: 1, burn: 4 }, 'Every enemy burns.'),
  C('phoenix-pyre', 'Phoenix Pyre', 2, 'rare', 'skill', '♛', { heal: 14, ash: 8, exhaust: 1 }),
  C('ash-storm', 'Ash Storm', 2, 'rare', 'attack', '☁', { dmg: 9, aoe: 1, weak: 1 }, 'Hits every enemy.'),
  C('world-burner', 'World Burner', 3, 'rare', 'attack', '☀', { dmg: 30, self: 4 }),
  C('eternal-flame', 'Eternal Flame', 2, 'rare', 'power', '♨', { str: 3, ash: 6 }),
  C('cinder-choir', 'Cinder Choir', 2, 'rare', 'skill', '♪', { draw: 3, energy: 1 }),
  C('grave-forge', 'Grave Forge', 2, 'rare', 'power', '⚒', { block: 12, str: 2 }),
  C('nine-lives', 'Nine Lives', 1, 'rare', 'skill', '✦', { heal: 9, draw: 2, exhaust: 1 }),
  C('pyroclasm', 'Pyroclasm', 2, 'rare', 'attack', '⬢', { dmg: 13, hits: 2 }),
  C('ashen-crown', 'Ashen Crown', 1, 'rare', 'power', '♛', { ash: 12, str: 1 }),
  C('soul-kiln', 'Soul Kiln', 2, 'rare', 'skill', '▣', { ash: 16, self: 5 }, 'Your pain, minted.'),
  C('dawn-breaker', 'Dawn Breaker', 2, 'rare', 'attack', '☀', { dmg: 20, vuln: 2 }),
  C('void-ember', 'Void Ember', 1, 'rare', 'attack', '◉', { dmg: 12, exhaust: 1 }),
  C('storm-of-soot', 'Storm of Soot', 2, 'rare', 'skill', '≋', { weak: 3, vuln: 2, block: 8 }),
  C('heart-of-coal', 'Heart of Coal', 2, 'rare', 'skill', '♥', { block: 16, heal: 6 }),
  C('fox-god-tail', 'Fox-God Tail', 2, 'rare', 'attack', '✦', { dmg: 6, hits: 4 }),
  C('oracle-verdict', 'Oracle Verdict', 2, 'rare', 'attack', '☾', { dmg: 15, draw: 2 }),
  C('iron-phoenix', 'Iron Phoenix', 3, 'rare', 'skill', '♞', { block: 20, str: 2, exhaust: 1 }),
  C('burn-the-map', 'Burn the Map', 1, 'rare', 'skill', '✕', { draw: 4, ash: 4, exhaust: 1 }),
  C('cataclysm', 'Cataclysm', 3, 'rare', 'attack', '⬢', { dmg: 24, aoe: 1, self: 3 }, 'Hits every enemy.'),
  C('ember-throne', 'Ember Throne', 2, 'rare', 'power', '♜', { energy: 1, str: 2 }),
  C('last-candle', 'Last Candle', 0, 'rare', 'skill', '✚', { heal: 12, exhaust: 1 }),
  C('ashen-legion', 'Ashen Legion', 2, 'rare', 'attack', '♟', { dmg: 8, hits: 3, ash: 5 }),
  C('final-burning', 'The Final Burning', 3, 'rare', 'attack', '🔥', { dmg: 36, exhaust: 1 }, 'One card. One fire.'),
];

export const cardById = (id) => CARDS.find((c) => c.id === id);

// Upgraded ("+") numbers: damage/block/heal grow by half, ash by +2.
export function scaledFx(card, upgraded) {
  if (!upgraded) return card.fx;
  const fx = { ...card.fx };
  for (const k of ['dmg', 'block', 'heal']) if (fx[k]) fx[k] = Math.round(fx[k] * 1.5);
  if (fx.ash > 0) fx.ash += 2;
  if (fx.burn) fx.burn += 1;
  return fx;
}

export function cardText(card, upgraded = false) {
  const fx = scaledFx(card, upgraded);
  const parts = [];
  if (fx.dmg) parts.push(`Deal ${fx.dmg}${fx.hits ? ` × ${fx.hits}` : ''} damage${fx.aoe ? ' to ALL' : ''}.`);
  if (fx.block) parts.push(`Gain ${fx.block} Block.`);
  if (fx.burn) parts.push(`Apply ${fx.burn} Burn.`);
  if (fx.weak) parts.push(`Apply ${fx.weak} Weak.`);
  if (fx.vuln) parts.push(`Apply ${fx.vuln} Vulnerable.`);
  if (fx.draw) parts.push(`Draw ${fx.draw}.`);
  if (fx.energy) parts.push(`Gain ${fx.energy} Energy.`);
  if (fx.str) parts.push(`Gain ${fx.str} Strength.`);
  if (fx.heal) parts.push(`Heal ${fx.heal}.`);
  if (fx.ash) parts.push(fx.ash > 0 ? `Burns for +${fx.ash} extra Ash.` : `Costs ${-fx.ash} Ash.`);
  if (fx.self) parts.push(`Lose ${fx.self} HP.`);
  if (fx.exhaust) parts.push('Exhaust.');
  if (card.note) parts.push(card.note);
  return parts.join(' ');
}

// Ash a card yields when played: its cost is the fuel, plus any bonus.
export function ashYield(card, upgraded = false) {
  const fx = scaledFx(card, upgraded);
  return Math.max(0, card.cost + 1 + (fx.ash || 0));
}
