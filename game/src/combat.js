// Run state and combat rules. THE ONE RULE lives here: every card you
// play burns, and its ash is currency — spent in shops, on kindling
// mid-fight, and counted in the ledger when the run ends.
import { CARDS, cardById, scaledFx, ashYield } from './cards.js';
import { FOES, ELITES, BOSSES } from './enemies.js';
import { heroById } from './heroes.js';
import { generateMap } from './map.js';
import { makeRng } from './rng.js';

let uid = 1;
export const inst = (id, up = false) => ({ id, up, uid: uid++ });
export const hasRelic = (run, id) => run.relics.includes(id);

export function newRun(heroId, seed) {
  const hero = heroById(heroId);
  const rng = makeRng(seed);
  const run = {
    hero, seed, rng,
    hp: hero.hp, maxHp: hero.hp, ash: 30,
    deck: hero.deck.map((id) => inst(id)),
    relics: [hero.starterRelic],
    floors: generateMap(rng),
    current: null, visited: [], floor: 0,
    stats: { damage: 0, cardsPlayed: 0, ashEarned: 0, kills: 0, floorsCleared: 0 },
    over: false, won: false, phoenixUsed: false,
  };
  return run;
}

function pickEnemies(run, type) {
  const rng = run.rng, floor = Math.max(1, run.floor);
  if (type === 'boss') return [rng.pick(BOSSES)];
  if (type === 'elite') return [rng.pick(ELITES), ...(floor >= 9 ? [rng.pick(FOES)] : [])];
  const count = floor <= 2 ? 1 : floor <= 6 ? rng.int(1, 2) : rng.int(2, 3);
  const pool = FOES.filter((e) => e.hp <= 34 + floor * 4);
  return Array.from({ length: count }, () => rng.pick(pool.length ? pool : FOES));
}

export function startFight(run, type) {
  const scale = 1 + Math.max(0, run.floor - 1) * 0.045;
  const enemies = pickEnemies(run, type).map((def) => ({
    def, hp: Math.round(def.hp * scale), maxHp: Math.round(def.hp * scale),
    block: 0, str: 0, weak: hasRelic(run, 'smoke-mirror') ? 1 : 0,
    vuln: 0, burn: 0, moveIdx: run.rng.int(0, def.moves.length - 1),
  }));
  const fight = {
    type, enemies,
    draw: run.rng.shuffle(run.deck.map((c) => ({ ...c }))),
    hand: [], discard: [], exhaust: [],
    energy: run.hero.energy + (hasRelic(run, 'molten-core') ? 1 : 0),
    maxEnergy: run.hero.energy + (hasRelic(run, 'molten-core') ? 1 : 0),
    block: hasRelic(run, 'anvil-soul') ? 8 : 0,
    str: (hasRelic(run, 'kiln-gloves') ? 1 : 0) + (type === 'elite' && hasRelic(run, 'pyre-banner') ? 2 : 0),
    turn: 1, playedThisTurn: 0, log: [], selected: null, done: false, won: false,
  };
  if (type === 'boss' && hasRelic(run, 'furnace-crown')) run.hp = Math.min(run.maxHp, run.hp + 20);
  drawCards(run, fight, 5 + (hasRelic(run, 'soot-lens') ? 1 : 0));
  fight.energy += hasRelic(run, 'kindled-crown') ? 1 : 0;
  return fight;
}

export function drawCards(run, fight, n) {
  for (let i = 0; i < n; i++) {
    if (!fight.draw.length) {
      if (!fight.discard.length) return;
      fight.draw = run.rng.shuffle(fight.discard);
      fight.discard = [];
    }
    if (fight.hand.length < 10) fight.hand.push(fight.draw.pop());
  }
}

function dealTo(run, fight, enemy, amount) {
  let dmg = amount;
  if (enemy.vuln > 0) dmg = Math.round(dmg * 1.5);
  const blocked = Math.min(enemy.block, dmg);
  enemy.block -= blocked;
  const dealt = dmg - blocked;
  enemy.hp -= dealt;
  run.stats.damage += dealt;
  return dealt;
}

export function playCard(run, fight, handIdx, targetIdx = 0) {
  const cardInst = fight.hand[handIdx];
  if (!cardInst || fight.done) return null;
  const card = cardById(cardInst.id);
  if (card.cost > fight.energy) return null;
  const fx = scaledFx(card, cardInst.up);
  fight.energy -= card.cost;
  fight.hand.splice(handIdx, 1);
  fight.playedThisTurn++;
  run.stats.cardsPlayed++;

  // THE ONE RULE: the played card burns into ash.
  let ash = ashYield(card, cardInst.up);
  if (hasRelic(run, 'world-ash')) ash += 1;
  if (card.cost === 0 && hasRelic(run, 'fox-tail-ember')) ash += 2;
  if (fight.playedThisTurn === 1 && hasRelic(run, 'ember-heart')) ash += 3;
  run.ash = Math.max(0, run.ash + ash);
  run.stats.ashEarned += Math.max(0, ash);

  const alive = fight.enemies.filter((e) => e.hp > 0);
  const target = alive.includes(fight.enemies[targetIdx]) ? fight.enemies[targetIdx] : alive[0];
  const events = [{ kind: 'burn', card: card.name, ash }];
  if (fx.dmg) {
    const hits = fx.hits || 1;
    const targets = fx.aoe ? alive : [target].filter(Boolean);
    for (const t of targets) for (let h = 0; h < hits; h++) {
      const dealt = dealTo(run, fight, t, fx.dmg + fight.str);
      events.push({ kind: 'hit', enemy: t.def.name, dealt });
      if (hasRelic(run, 'wildfire-seed')) t.burn += 1;
    }
  }
  if (fx.block) fight.block += fx.block;
  if (fx.burn) for (const t of fx.aoe ? alive : [target].filter(Boolean)) t.burn += fx.burn;
  if (fx.weak && target) target.weak += fx.weak;
  if (fx.vuln && target) target.vuln += fx.vuln;
  if (fx.str) fight.str += fx.str;
  if (fx.energy) fight.energy += fx.energy;
  if (fx.heal) run.hp = Math.min(run.maxHp, run.hp + fx.heal);
  if (fx.self) run.hp -= fx.self;
  if (fx.draw) drawCards(run, fight, fx.draw);
  if (card.cost === 0 && hasRelic(run, 'fox-god-bell')) drawCards(run, fight, 1);
  if (fight.playedThisTurn === 3 && hasRelic(run, 'soot-pipe')) drawCards(run, fight, 1);

  (fx.exhaust ? fight.exhaust : fight.discard).push(cardInst);
  checkFightEnd(run, fight);
  return events;
}

// Spend ash mid-fight: kindle the fire for energy and a card.
export function kindle(run, fight) {
  if (run.ash < 10 || fight.done) return false;
  run.ash -= 10;
  fight.energy += 1;
  drawCards(run, fight, 1);
  if (hasRelic(run, 'slag-shield')) fight.block += 4;
  return true;
}

export function endTurn(run, fight) {
  if (fight.done) return [];
  const events = [];
  // Burn ticks before enemies act.
  for (const e of fight.enemies) {
    if (e.hp > 0 && e.burn > 0) {
      const tick = e.burn + (hasRelic(run, 'iron-lung') ? 2 : 0);
      e.hp -= tick; run.stats.damage += tick;
      events.push({ kind: 'burnTick', enemy: e.def.name, dealt: tick });
      e.burn = Math.max(0, e.burn - 1);
    }
  }
  checkFightEnd(run, fight);
  if (fight.done) return events;
  for (const e of fight.enemies) {
    if (e.hp <= 0) continue;
    const move = e.def.moves[e.moveIdx % e.def.moves.length];
    e.moveIdx++;
    if (move.kind === 'attack') {
      const hits = move.hits || 1;
      for (let h = 0; h < hits; h++) {
        let dmg = move.n + e.str;
        if (e.weak > 0) dmg = Math.round(dmg * 0.75);
        if (hasRelic(run, 'soot-cape')) dmg = Math.max(0, dmg - 1);
        const blocked = Math.min(fight.block, dmg);
        fight.block -= blocked;
        run.hp -= dmg - blocked;
        events.push({ kind: 'hurt', enemy: e.def.name, dealt: dmg - blocked });
      }
    } else if (move.kind === 'block') e.block += move.n;
    else if (move.kind === 'buff') e.str += move.n;
    else if (move.kind === 'debuff') { fight.str = Math.max(0, fight.str - 0); events.push({ kind: 'debuff', enemy: e.def.name }); }
    if (e.weak > 0) e.weak--;
    if (e.vuln > 0) e.vuln--;
  }
  if (run.hp <= 0) {
    if (hasRelic(run, 'phoenix-feather') && !run.phoenixUsed) {
      run.phoenixUsed = true; run.hp = 12;
      events.push({ kind: 'phoenix' });
    } else { run.hp = 0; run.over = true; fight.done = true; return events; }
  }
  fight.discard.push(...fight.hand);
  fight.hand = [];
  fight.block = 0;
  fight.turn++;
  fight.playedThisTurn = 0;
  fight.energy = fight.maxEnergy;
  drawCards(run, fight, 5);
  return events;
}

function checkFightEnd(run, fight) {
  if (fight.enemies.every((e) => e.hp <= 0) && !fight.done) {
    fight.done = true; fight.won = true;
    run.stats.kills += fight.enemies.length;
    run.stats.floorsCleared++;
    let reward = fight.type === 'boss' ? 60 : fight.type === 'elite' ? 35 : 14;
    if (fight.type === 'elite' && hasRelic(run, 'grave-bell')) reward += 20;
    if (fight.type === 'boss' && hasRelic(run, 'ashen-throne-chip')) reward += 40;
    run.ash += reward; run.stats.ashEarned += reward;
    if (hasRelic(run, 'coal-rosary')) run.hp = Math.min(run.maxHp, run.hp + 3);
    fight.rewardAsh = reward;
  }
}

// Post-fight draft: elites tilt the rarity roll toward rares, and the
// Oracle Bone relic widens the choice from three cards to four.
export function draftChoices(run, elite = false) {
  const n = hasRelic(run, 'oracle-bone') ? 4 : 3;
  const out = [];
  for (let i = 0; i < n; i++) {
    const roll = run.rng.next();
    const rareCut = (elite ? 0.30 : 0.12) * (hasRelic(run, 'charmed-coal') ? 2 : 1);
    const rarity = roll < rareCut ? 'rare' : roll < rareCut + 0.38 ? 'uncommon' : 'common';
    out.push(run.rng.pick(CARDS.filter((c) => c.rarity === rarity)));
  }
  return out;
}
