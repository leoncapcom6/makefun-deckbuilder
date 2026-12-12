// The four playable heroes. Each starts with a different deck flavour,
// a signature relic and a different relationship to ash: the currency
// every played card burns into.
export const HEROES = [
  {
    id: 'pyre-knight', name: 'PYRE KNIGHT', title: 'The Oath That Burns',
    hp: 82, energy: 3, color: '#ff7a2f', glyph: '♞',
    blurb: 'Heavy strikes. Every burn feeds the next blow.',
    starterRelic: 'ember-heart',
    deck: ['strike', 'strike', 'strike', 'strike', 'guard', 'guard', 'guard', 'kindle-blade', 'ash-shield', 'ember-toss'],
  },
  {
    id: 'soot-oracle', name: 'SOOT ORACLE', title: 'Reads Tomorrow in Cinders',
    hp: 68, energy: 3, color: '#b78cff', glyph: '☾',
    blurb: 'Draws deep, weakens intents, spends ash on foresight.',
    starterRelic: 'soot-lens',
    deck: ['strike', 'strike', 'strike', 'guard', 'guard', 'guard', 'foresee', 'soot-veil', 'ember-toss', 'omen'],
  },
  {
    id: 'grave-smith', name: 'GRAVE SMITH', title: 'Forges Weapons from the Dead',
    hp: 90, energy: 3, color: '#ffd166', glyph: '⚒',
    blurb: 'Block becomes damage. Ash is just unspent steel.',
    starterRelic: 'anvil-soul',
    deck: ['strike', 'strike', 'strike', 'guard', 'guard', 'guard', 'guard', 'iron-stance', 'ash-shield', 'hammer-fall'],
  },
  {
    id: 'cinder-fox', name: 'CINDER FOX', title: 'Nine Lives, All of Them Lit',
    hp: 64, energy: 4, color: '#ff4d6d', glyph: '✦',
    blurb: 'Cheap cards, huge turns, burns the whole hand for ash.',
    starterRelic: 'fox-tail-ember',
    deck: ['strike', 'strike', 'strike', 'guard', 'guard', 'quick-spark', 'quick-spark', 'ember-toss', 'fan-the-flames', 'slip-away'],
  },
];

// Fall back to the Pyre Knight for an unknown id so a bad link can
// never soft-lock the hero select screen.
export function heroById(id) {
  return HEROES.find((h) => h.id === id) || HEROES[0];
}
