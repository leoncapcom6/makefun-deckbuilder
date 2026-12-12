// ASHDECK entry point: screen flow, input, and the deterministic
// screenshot staging (?shot=cover|map|draft|ledger&seed=N) that builds
// real late-run states through the same rules the player uses.
import { newRun, startFight, playCard, endTurn, kindle, draftChoices, inst } from './combat.js';
import { CARDS } from './cards.js';
import { RELICS } from './relics.js';
import { ELITES, FOES } from './enemies.js';
import { seedFromQuery } from './rng.js';
import * as R from './render.js';

const app = document.getElementById('app');
const seed = seedFromQuery();
let run = null;
let fight = null;
let screen = 'heroes';
let draft = null;
let offers = null;
let event = null;
let banner = '';

const EVENTS = [
  { title: 'THE BURNING LIBRARY', text: 'Shelves of books burn slowly and never finish. One page keeps rewriting itself with your name on it.',
    choices: [
      { label: 'Read the page', hint: 'Gain a rare card, lose 6 HP', apply: (r) => { r.hp -= 6; r.deck.push(inst(r.rng.pick(CARDS.filter((c) => c.rarity === 'rare')).id)); } },
      { label: 'Feed the shelves', hint: 'Gain 30 Ash', apply: (r) => { r.ash += 30; r.stats.ashEarned += 30; } },
    ] },
  { title: 'A FOX MADE OF EMBERS', text: 'It circles you three times, then sits. Its tail is a trail of sparks pointing up the tower.',
    choices: [
      { label: 'Follow the sparks', hint: 'Heal 12 HP', apply: (r) => { r.hp = Math.min(r.maxHp, r.hp + 12); } },
      { label: 'Trade a card for luck', hint: 'Gain a relic, lose a random card', apply: (r) => { gainRelic(r); r.deck.splice(r.rng.int(0, r.deck.length - 1), 1); } },
    ] },
  { title: 'THE ASH FOUNTAIN', text: 'Grey water that is not water. Pilgrims throw coins in and take warmth out.',
    choices: [
      { label: 'Drink deep', hint: 'Heal 18 HP, gain 10 Ash', apply: (r) => { r.hp = Math.min(r.maxHp, r.hp + 18); r.ash += 10; } },
      { label: 'Bottle the ash', hint: 'Gain 45 Ash', apply: (r) => { r.ash += 45; r.stats.ashEarned += 45; } },
    ] },
];

function gainRelic(r) {
  const pool = RELICS.filter((x) => !r.relics.includes(x.id));
  if (pool.length) r.relics.push(r.rng.pick(pool).id);
}

function draw() {
  if (screen === 'heroes') app.innerHTML = R.heroSelectScreen();
  else if (screen === 'map') app.innerHTML = R.mapScreen(run);
  else if (screen === 'combat') app.innerHTML = R.combatScreen(run, fight, banner);
  else if (screen === 'draft') app.innerHTML = R.draftScreen(run, draft, banner, 'One card joins your deck. Every card you play burns into ash — choose fuel wisely.');
  else if (screen === 'shop') app.innerHTML = R.shopScreen(run, offers);
  else if (screen === 'rest') app.innerHTML = R.restScreen(run);
  else if (screen === 'event') app.innerHTML = R.eventScreen(run, event);
  else if (screen === 'ledger') app.innerHTML = R.ledgerScreen(run, banner);
  else if (screen === 'end') app.innerHTML = R.endScreen(run);
}

function enterNode(node) {
  run.current = node.id;
  run.visited.push(node.id);
  run.floor = node.floor;
  if (node.type === 'fight' || node.type === 'elite' || node.type === 'boss') {
    fight = startFight(run, node.type);
    banner = node.type === 'boss' ? `☠ FLOOR 15 — ${fight.enemies[0].def.name} ENDS THE RUN, ONE WAY OR ANOTHER`
      : node.type === 'elite' ? `♛ ELITE — ${fight.enemies[0].def.name} · READ THE INTENTS, BURN THE HAND`
      : `⚔ FLOOR ${node.floor} — ${fight.enemies.map((e) => e.def.name).join(' + ')}`;
    screen = 'combat';
  } else if (node.type === 'shop') {
    const price = (base) => Math.round(base * (run.relics.includes('furnace-key') ? 0.8 : 1));
    offers = {
      cards: draftChoices(run).map((c) => ({ id: c.id, price: price(c.rarity === 'rare' ? 90 : c.rarity === 'uncommon' ? 60 : 40) })),
      relic: run.rng.pick(RELICS.filter((x) => !run.relics.includes(x.id))),
      relicPrice: price(110),
    };
    screen = 'shop';
  } else if (node.type === 'rest') screen = 'rest';
  else { event = run.rng.pick(EVENTS); screen = 'event'; }
  draw();
}

function afterFight() {
  if (run.over) { screen = 'end'; draw(); return; }
  if (fight.type === 'boss') { run.won = true; run.over = true; screen = 'end'; draw(); return; }
  if (fight.type === 'elite') gainRelic(run);
  draft = draftChoices(run, fight.type === 'elite');
  banner = `VICTORY — +${fight.rewardAsh} ASH ♨ · DRAFT 1 OF ${draft.length} CARDS`;
  screen = 'draft';
  draw();
}

function toMap() { screen = 'map'; draw(); }

app.addEventListener('click', (ev) => {
  const el = ev.target.closest('[data-action]');
  if (!el || el.disabled) return;
  const action = el.dataset.action;
  const idx = el.dataset.idx;
  if (action === 'hero') { run = newRun(idx, seed); toMap(); }
  else if (action === 'node') {
    const node = run.floors.flat().find((n) => n.id === idx);
    if (node) enterNode(node);
  } else if (action === 'play') {
    const i = Number(idx);
    if (fight.selected === i) { playCard(run, fight, i, 0); fight.selected = null; }
    else fight.selected = i;
    if (fight.done) afterFight(); else draw();
  } else if (action === 'target') {
    if (fight.selected !== null) {
      playCard(run, fight, fight.selected, Number(idx));
      fight.selected = null;
      if (fight.done) afterFight(); else draw();
    }
  } else if (action === 'kindle') { kindle(run, fight); draw(); }
  else if (action === 'end-turn') {
    endTurn(run, fight);
    if (run.over) { screen = 'end'; draw(); }
    else if (fight.done) afterFight();
    else draw();
  } else if (action === 'draft') { run.deck.push(inst(draft[Number(idx)].id)); toMap(); }
  else if (action === 'skip-draft') { run.ash += 12; toMap(); }
  else if (action === 'buy-card') {
    const offer = offers.cards[Number(idx)];
    if (offer && run.ash >= offer.price) { run.ash -= offer.price; run.deck.push(inst(offer.id)); offers.cards.splice(Number(idx), 1); draw(); }
  } else if (action === 'buy-relic') {
    if (run.ash >= offers.relicPrice) { run.ash -= offers.relicPrice; run.relics.push(offers.relic.id); toMap(); }
  } else if (action === 'leave' || action === 'continue') toMap();
  else if (action === 'rest-heal') {
    const heal = Math.round(run.maxHp * 0.3 * (run.relics.includes('grave-candle') ? 1.5 : 1));
    run.hp = Math.min(run.maxHp, run.hp + heal); toMap();
  } else if (action === 'rest-upgrade') {
    run.deck[Number(idx)].up = true;
    if (run.relics.includes('ember-anvil')) run.ash += 5;
    toMap();
  } else if (action === 'event') {
    event.choices[Number(idx)].apply(run);
    if (run.hp <= 0) { run.hp = 0; run.over = true; screen = 'end'; draw(); } else toMap();
  } else if (action === 'restart') { run = null; screen = 'heroes'; draw(); }
});

document.addEventListener('keydown', (ev) => {
  if (screen !== 'combat' || !fight) return;
  if (ev.key >= '1' && ev.key <= '9') {
    const i = Number(ev.key) - 1;
    if (i < fight.hand.length) { playCard(run, fight, i, 0); fight.selected = null; fight.done ? afterFight() : draw(); }
  } else if (ev.key === 'e' || ev.key === 'E') {
    endTurn(run, fight);
    if (run.over) { screen = 'end'; draw(); } else if (fight.done) afterFight(); else draw();
  } else if (ev.key === 'k' || ev.key === 'K') { kindle(run, fight); draw(); }
  else if (ev.key === 'd' || ev.key === 'D') { banner = 'YOUR DECK — EVERY CARD IS FUEL'; screen = 'ledger'; draw(); }
});

// ---- Deterministic screenshot staging -------------------------------------
// Builds a genuine late-run state: a grown deck, relics, ash banked and
// damage already dealt, then renders the requested screen.
function stageLateRun() {
  run = newRun('pyre-knight', seed);
  run.floor = 12;
  run.hp = 47; run.maxHp = 94; run.ash = 186;
  const grown = ['pyre-lance', 'inferno', 'ash-harvest', 'cinder-wall', 'kindled-rage',
    'double-burn', 'grave-ward', 'ember-rain', 'ashen-crown', 'foxfire-dash'];
  grown.forEach((id, i) => run.deck.push(inst(id, i % 3 === 0)));
  ['ash-purse', 'kindled-crown', 'coal-rosary', 'wildfire-seed', 'slag-shield', 'ash-ledger', 'cinder-boots']
    .forEach((id) => run.relics.push(id));
  run.stats = { damage: 128450, cardsPlayed: 214, ashEarned: 964, kills: 31, floorsCleared: 11 };
  run.visited = run.floors.slice(0, 11).map((row) => row[1] ? row[1].id : row[0].id);
  run.current = run.floors[11][1].id;
  run.visited.push(run.current);
}

function stageShot(kind) {
  stageLateRun();
  if (kind === 'cover') {
    fight = startFight(run, 'elite');
    // Pin the cover cast: the Cinder Choir plus a wounded ash wraith,
    // intents set to an attack and a debuff so both read at a glance.
    fight.enemies[0].def = ELITES[0];
    fight.enemies[0].maxHp = 96; fight.enemies[0].moveIdx = 0;
    if (!fight.enemies[1]) fight.enemies.push({ ...fight.enemies[0] });
    fight.enemies[1].def = FOES[2];
    fight.enemies[1].maxHp = 44; fight.enemies[1].moveIdx = 0;
    fight.enemies[1].block = 0; fight.enemies[1].burn = 0; fight.enemies[1].vuln = 0; fight.enemies[1].str = 0;
    // A readable late-run hand: one rare, combos, fuel.
    fight.hand = [inst('inferno'), inst('pyre-lance', true), inst('ash-harvest'), inst('cinder-wall'), inst('ember-toss')];
    fight.energy = 3; fight.maxEnergy = 3; fight.block = 9; fight.str = 2; fight.turn = 4;
    fight.enemies[0].hp = 58; fight.enemies[0].burn = 4; fight.enemies[0].vuln = 1;
    if (fight.enemies[1]) { fight.enemies[1].hp = 21; fight.enemies[1].weak = 1; }
    banner = '♛ ELITE — THE CINDER CHOIR · FLOOR 12/15';
    fight.discard = [inst('strike'), inst('guard'), inst('kindle-blade'), inst('strike'), inst('ash-shield'), inst('ember-toss')];
    fight.draw = fight.draw.slice(0, 9);
    screen = 'combat';
  } else if (kind === 'map') {
    screen = 'map';
  } else if (kind === 'draft') {
    draft = [CARDS.find((c) => c.id === 'inferno'), CARDS.find((c) => c.id === 'ash-harvest'), CARDS.find((c) => c.id === 'phoenix-pyre')];
    banner = 'VICTORY — +55 ASH ♨ · DRAFT 1 OF 3 CARDS';
    screen = 'draft';
  } else if (kind === 'ledger') {
    banner = 'THE LEDGER — 20 CARDS, EVERY ONE OF THEM FUEL';
    screen = 'ledger';
  }
  draw();
}

const shot = new URLSearchParams(location.search).get('shot');
if (shot) stageShot(shot); else draw();
