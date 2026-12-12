// 36 relics. Most bend the one rule of ASHDECK — what a burning card
// pays, what ash buys, what the fire gives back.
const R = (id, name, icon, text) => ({ id, name, icon, text });

export const RELICS = [
  R('ember-heart', 'Ember Heart', '♥', 'First card each turn burns for +3 Ash.'),
  R('soot-lens', 'Soot Lens', '◉', 'Draw +1 card on turn 1.'),
  R('anvil-soul', 'Anvil Soul', '⚒', 'Start each fight with 8 Block.'),
  R('fox-tail-ember', 'Fox-Tail Ember', '✦', '0-cost cards burn for +2 Ash.'),
  R('ash-purse', 'Ash Purse', '▣', 'Gain 25 Ash now.'),
  R('kindled-crown', 'Kindled Crown', '♛', '+1 Energy on turn 1.'),
  R('grave-bell', 'Grave Bell', '♪', 'Elites drop +20 Ash.'),
  R('coal-rosary', 'Coal Rosary', '✚', 'Heal 3 after every fight.'),
  R('smoke-mirror', 'Smoke Mirror', '◐', 'Enemies start Weak 1.'),
  R('furnace-key', 'Furnace Key', '⚿', 'Shop prices −20%.'),
  R('phoenix-feather', 'Phoenix Feather', '♨', 'Survive death once at 12 HP.'),
  R('ashen-locket', 'Ashen Locket', '♥', '+12 Max HP.'),
  R('cinder-boots', 'Cinder Boots', '➤', 'First attack each fight +6 damage.'),
  R('oracle-bone', 'Oracle Bone', '☾', 'Drafts show 4 cards, pick 1.'),
  R('iron-lung', 'Iron Lung', '≋', 'Burn ticks deal +2.'),
  R('slag-shield', 'Slag Shield', '🛡', 'Gain 4 Block when you spend Ash.'),
  R('ember-compass', 'Ember Compass', '✧', 'Events always pay Ash.'),
  R('kiln-gloves', 'Kiln Gloves', '✊', 'Strength +1 in every fight.'),
  R('soot-cape', 'Soot Cape', '☁', 'Take 1 less damage from every hit.'),
  R('ash-ledger', 'Ash Ledger', '▦', 'Every 50 Ash banked: +1 Strength.'),
  R('wildfire-seed', 'Wildfire Seed', '♧', 'Attacks apply 1 Burn.'),
  R('grave-candle', 'Grave Candle', '☀', 'Rest sites heal +50%.'),
  R('cinder-dice', 'Cinder Dice', '⚄', 'Random card in hand costs 0 each turn.'),
  R('molten-core', 'Molten Core', '⬢', '+1 Energy every turn.'),
  R('ash-wings', 'Ash Wings', '✦', 'Skip a floor once per run.'),
  R('pyre-banner', 'Pyre Banner', '⚑', 'Elite fights: +2 Strength.'),
  R('soot-pipe', 'Soot Pipe', '♪', 'Draw +1 after playing 3 cards.'),
  R('ember-anvil', 'Ember Anvil', '⚒', 'Upgrades also grant +5 Ash.'),
  R('charmed-coal', 'Charmed Coal', '◆', 'Rare cards appear twice as often.'),
  R('ashen-veil', 'Ashen Veil', '≋', 'First debuff each fight is negated.'),
  R('furnace-crown', 'Furnace Crown', '♛', 'Boss fights: heal 20 first.'),
  R('cinder-heart-2', 'Second Heart', '♥', '+20 Max HP, heal 20.'),
  R('fox-god-bell', 'Fox-God Bell', '♪', '0-cost cards draw on burn.'),
  R('world-ash', 'World Ash', '☀', 'All cards burn for +1 Ash.'),
  R('last-ember', 'The Last Ember', '🔥', 'At ≤10 HP: +3 Strength.'),
  R('ashen-throne-chip', 'Throne Chip', '♜', 'Win more: +40 Ash after bosses.'),
];

// Relic text is shown verbatim in tooltips, the shop and the ledger.
export const relicById = (id) => RELICS.find((r) => r.id === id);
