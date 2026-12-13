// All screen rendering: hero select, map, combat, draft, shop, rest,
// event and the run ledger. DOM cards on purpose — they stay readable
// at thumbnail size where canvas text would blur.
import { cardById, cardText, ashYield } from './cards.js';
import { intentLabel, intentWord } from './enemies.js';
import { NODE_META } from './map.js';
import { relicById } from './relics.js';
import { HEROES } from './heroes.js';
import { figureSvg, arenaBackdrop } from './art.js';

export const CENSUS = '72 CARDS × 3 RARITIES · 18 FOES · 9 ELITES + 3 BOSSES · 36 RELICS · 4 HEROES · 15-FLOOR MAP';
export const ONE_RULE = 'ONE RULE: every card you play BURNS into ASH — ash is money.';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function topBar(run, extra = '') {
  return `<header class="topbar">
    <div class="logo">ASH<span>DECK</span></div>
    <div class="rule-pill">🔥 ${ONE_RULE}</div>
    <div class="top-stats">
      <span class="tstat hp">♥ ${run.hp}/${run.maxHp}</span>
      <span class="tstat ash">♨ ${run.ash} ASH</span>
      <span class="tstat">FLOOR ${Math.max(1, run.floor)}/15</span>
      ${extra}
    </div>
  </header>`;
}

export function censusStrip() {
  return `<footer class="census">${CENSUS}</footer>`;
}

export function miniMapStrip(run) {
  const cells = run.floors.map((row, i) => {
    const f = i + 1;
    const cls = f < run.floor ? 'done' : f === run.floor ? 'here' : '';
    const icon = f === 15 ? '☠' : row.some((n) => n.type === 'elite') ? '♛' : '●';
    return `<span class="mm ${cls}" title="Floor ${f}">${icon}<small>${f}</small></span>`;
  }).join('<i class="mm-link"></i>');
  return `<div class="minimap"><span class="mm-label">MAP → BOSS</span>${cells}</div>`;
}

export function cardHtml(cardInst, opts = {}) {
  const card = cardById(cardInst.id);
  const up = cardInst.up;
  const playable = opts.playable !== false;
  return `<button class="card rarity-${card.rarity} ${playable ? '' : 'unplayable'} ${opts.selected ? 'selected' : ''} ${opts.big ? 'big' : ''}"
      data-action="${opts.action || 'play'}" data-idx="${opts.idx ?? ''}" data-card="${card.id}">
    <span class="cost">${card.cost}</span>
    <span class="rarity-tag">${card.rarity.toUpperCase()}</span>
    <span class="card-icon">${card.icon}</span>
    <span class="card-name">${esc(card.name)}${up ? '+' : ''}</span>
    <span class="card-type">${card.type.toUpperCase()}</span>
    <span class="card-text">${esc(cardText(card, up))}</span>
    <span class="card-burn">🔥 BURNS → +${ashYield(card, up)} ASH</span>
  </button>`;
}

// Figures come from art.js: one silhouette per archetype (knight,
// oracle, fox, spider, kiln…) so class reads at thumbnail size.
function enemyFigure(e) {
  return figureSvg(e.def, 'foe-art');
}

function heroFigure(run) {
  return figureSvg(run.hero, 'hero-art');
}

export function relicBar(run) {
  return `<div class="relic-bar">${run.relics.map((id) => {
    const r = relicById(id);
    return `<span class="relic-chip" title="${esc(r.name)}: ${esc(r.text)}">${r.icon}</span>`;
  }).join('')}<span class="relic-count">${run.relics.length} RELICS</span></div>`;
}

export function combatScreen(run, fight, banner) {
  const enemies = fight.enemies.map((e, i) => {
    const move = e.def.moves[e.moveIdx % e.def.moves.length];
    const dead = e.hp <= 0;
    const status = [
      e.block ? `🛡 ${e.block}` : '', e.burn ? `🔥 BURN ${e.burn}` : '',
      e.weak ? `▼ WEAK ${e.weak}` : '', e.vuln ? `◆ VULN ${e.vuln}` : '',
      e.str ? `▲ STR +${e.str}` : '',
    ].filter(Boolean).join(' · ');
    return `<div class="enemy ${dead ? 'dead' : ''} tier-${e.def.tier}" data-action="target" data-idx="${i}">
      <div class="intent intent-${move.kind}"><b>${intentLabel(move)}</b><small>${intentWord(move)}</small></div>
      ${enemyFigure(e)}
      <div class="enemy-name">${esc(e.def.name)}</div>
      <div class="hpbar"><i style="width:${Math.max(0, (e.hp / e.maxHp) * 100)}%"></i><span>${Math.max(0, e.hp)} / ${e.maxHp} HP</span></div>
      <div class="enemy-status">${status || '&nbsp;'}</div>
    </div>`;
  }).join('');

  const hand = fight.hand.map((c, i) => cardHtml(c, {
    idx: i, playable: cardById(c.id).cost <= fight.energy, selected: fight.selected === i,
  })).join('');

  return `${topBar(run)}
  ${miniMapStrip(run)}
  <div class="banner">${esc(banner)}</div>
  <main class="arena">
    ${arenaBackdrop()}
    <section class="hero-side">
      ${heroFigure(run)}
      <div class="enemy-name">${run.hero.name}</div>
      <div class="hpbar hero-hp"><i style="width:${(run.hp / run.maxHp) * 100}%"></i><span>♥ ${run.hp} / ${run.maxHp}</span></div>
      <div class="hero-status">${fight.block ? `🛡 BLOCK ${fight.block}` : ''} ${fight.str ? `▲ STR +${fight.str}` : ''} TURN ${fight.turn}</div>
      ${relicBar(run)}
    </section>
    <section class="enemy-side">${enemies}</section>
  </main>
  <section class="hand-row">
    <div class="pile deck-pile"><b>${fight.draw.length}</b><small>DECK</small></div>
    <div class="energy-orb"><b>${fight.energy}</b><small>/ ${fight.maxEnergy} ENERGY</small></div>
    <div class="hand">${hand}</div>
    <div class="hand-actions">
      <button class="kindle" data-action="kindle">♨ KINDLE<br><small>10 ASH → +1⚡ +1 card</small></button>
      <button class="end-turn" data-action="end-turn">END TURN ▶</button>
      <div class="pile discard-pile"><b>${fight.discard.length}</b><small>DISCARD</small></div>
    </div>
  </section>
  ${censusStrip()}`;
}

export function mapScreen(run) {
  const reachable = new Set();
  if (!run.current) run.floors[0].forEach((n) => reachable.add(n.id));
  else {
    const cur = run.floors.flat().find((n) => n.id === run.current);
    (cur ? cur.next : []).forEach((id) => reachable.add(id));
  }
  // Node centres on a 1500×400 stage: one column per floor, lanes
  // spread over the height, so every road can be drawn as a line.
  const pos = new Map();
  run.floors.forEach((row, i) => row.forEach((n) => {
    pos.set(n.id, { x: (i + 0.5) * 100, y: ((n.lane + 0.5) / row.length) * 400 });
  }));
  const visited = new Set(run.visited);
  const edges = run.floors.flat().flatMap((n) => n.next.map((id) => {
    const a = pos.get(n.id);
    const b = pos.get(id);
    const walked = visited.has(n.id) && (visited.has(id) || id === run.current);
    const open = n.id === run.current && reachable.has(id);
    const cls = walked ? 'edge-walked' : open ? 'edge-open' : 'edge';
    return `<line class="${cls}" x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"/>`;
  })).join('');
  const nodes = run.floors.flat().map((n) => {
    const meta = NODE_META[n.type];
    const p = pos.get(n.id);
    const cls = n.id === run.current ? 'current' : visited.has(n.id) ? 'visited' : reachable.has(n.id) ? 'reachable' : '';
    return `<button class="map-node ${cls}" style="--node:${meta.color};left:${(p.x / 15).toFixed(2)}%;top:${(p.y / 4).toFixed(2)}%" data-action="node" data-idx="${n.id}" ${reachable.has(n.id) ? '' : 'disabled'}>
      <b>${meta.icon}</b><small>${meta.label}</small></button>`;
  }).join('');
  const floors = run.floors.map((row, i) =>
    `<span class="map-floor" style="left:${(((i + 0.5) * 100) / 15).toFixed(2)}%">${i + 1}</span>`).join('');
  return `${topBar(run)}
  <div class="banner">CHOOSE YOUR ROAD — 15 FLOORS TO THE BOSS</div>
  <main class="map-stage">
    <svg class="map-lines" viewBox="0 0 1500 400" preserveAspectRatio="none" aria-hidden="true">${edges}</svg>
    ${floors}${nodes}
  </main>
  <div class="map-legend">
    <span>⚔ FIGHT — draft a card</span><span>♛ ELITE — relic + big ash</span>
    <span>▣ SHOP — spend ash</span><span>☀ REST — heal or upgrade</span>
    <span>? EVENT — gamble</span><span>☠ BOSS — floor 15 ends the run</span>
  </div>
  ${relicBar(run)}
  ${censusStrip()}`;
}

export function draftScreen(run, choices, heading, sub) {
  return `${topBar(run)}
  <div class="banner">${esc(heading)}</div>
  <p class="screen-sub">${esc(sub)}</p>
  <main class="draft-row">${choices.map((c, i) => cardHtml({ id: c.id, up: false }, { idx: i, action: 'draft', big: true })).join('')}</main>
  <div class="draft-foot"><button class="ghost-btn" data-action="skip-draft">SKIP — take 12 ASH instead ♨</button>${relicBar(run)}</div>
  ${censusStrip()}`;
}

export function heroSelectScreen() {
  const heroes = HEROES.map((h, i) => `<button class="hero-card" style="--hero:${h.color}" data-action="hero" data-idx="${h.id}">
      <span class="hero-figure">${figureSvg(h, 'hero-card-art')}</span>
      <b>${h.name}</b><small>${h.title}</small>
      <span class="hero-stats">♥ ${h.hp} HP · ⚡ ${h.energy} ENERGY</span>
      <span class="hero-blurb">${h.blurb}</span>
    </button>`).join('');
  return `<header class="topbar"><div class="logo">ASH<span>DECK</span></div>
    <div class="rule-pill">🔥 ${ONE_RULE}</div></header>
  <div class="banner big-banner">CHOOSE YOUR HERO — THEN BURN YOUR WAY UP 15 FLOORS</div>
  <main class="hero-row">${heroes}</main>
  <p class="screen-sub">Play a card and it burns into ash. Spend ash in shops, kindle it mid-fight for energy, and read every enemy intent before it lands. Keys: 1–5 play cards, E ends the turn, K kindles.</p>
  ${censusStrip()}`;
}

export function shopScreen(run, offers) {
  const cards = offers.cards.map((o, i) => `<div class="shop-slot">${cardHtml({ id: o.id, up: false }, { idx: i, action: 'buy-card', playable: run.ash >= o.price })}
    <div class="price ${run.ash >= o.price ? '' : 'cant'}">♨ ${o.price} ASH</div></div>`).join('');
  const relic = offers.relic;
  return `${topBar(run)}
  <div class="banner">THE ASH MARKET — YOUR BURNED CARDS ARE THE COIN HERE</div>
  <main class="draft-row">${cards}
    <button class="relic-offer" data-action="buy-relic" ${run.ash >= offers.relicPrice ? '' : 'disabled'}>
      <span class="relic-big">${relic.icon}</span><b>${esc(relic.name)}</b>
      <small>${esc(relic.text)}</small><span class="price">♨ ${offers.relicPrice} ASH</span>
    </button>
  </main>
  <div class="draft-foot"><button class="ghost-btn" data-action="leave">LEAVE THE MARKET ▶</button>${relicBar(run)}</div>
  ${censusStrip()}`;
}

export function restScreen(run) {
  const upgradable = run.deck.filter((c) => !c.up).slice(0, 5);
  return `${topBar(run)}
  <div class="banner">REST BY THE LAST COALS — HEAL, OR FORGE A CARD STRONGER</div>
  <main class="rest-row">
    <button class="rest-choice" data-action="rest-heal"><b>☀ REST</b><span>Heal ${Math.round(run.maxHp * 0.3)} HP</span><small>${run.hp} → ${Math.min(run.maxHp, run.hp + Math.round(run.maxHp * 0.3))} HP</small></button>
    <div class="rest-upgrades"><h3>FORGE — upgrade one card to +</h3>
      <div class="draft-row small">${upgradable.map((c, i) => cardHtml(c, { idx: run.deck.indexOf(c), action: 'rest-upgrade' })).join('')}</div>
    </div>
  </main>
  ${censusStrip()}`;
}

export function eventScreen(run, event) {
  return `${topBar(run)}
  <div class="banner">? ${esc(event.title)}</div>
  <main class="event-wrap"><p class="event-text">${esc(event.text)}</p>
    <div class="event-choices">${event.choices.map((c, i) =>
      `<button class="event-choice" data-action="event" data-idx="${i}"><b>${esc(c.label)}</b><small>${esc(c.hint)}</small></button>`).join('')}
    </div></main>
  ${censusStrip()}`;
}

export function ledgerScreen(run, heading) {
  const groups = ['rare', 'uncommon', 'common'].map((rarity) => {
    const cards = run.deck.filter((c) => cardById(c.id).rarity === rarity);
    if (!cards.length) return '';
    const grouped = new Map();
    for (const c of cards) {
      const key = c.id + (c.up ? '+' : '');
      grouped.set(key, { c, n: (grouped.get(key)?.n || 0) + 1 });
    }
    const allRows = [...grouped.values()];
    // Cap the rows per rarity so a fat deck can never push the last
    // common row off the ledger — the overflow is counted, not cut.
    const shown = allRows.slice(0, 8);
    const hidden = allRows.slice(8).reduce((a, r) => a + r.n, 0);
    const rows = shown.map(({ c, n }) => {
      const card = cardById(c.id);
      return `<div class="ledger-row rarity-${rarity}"><span class="ledger-cost">${card.cost}</span>
        <span class="ledger-icon">${card.icon}</span><b>${esc(card.name)}${c.up ? '+' : ''}${n > 1 ? ` ×${n}` : ''}</b>
        <span class="ledger-text">${esc(cardText(card, c.up))}</span>
        <span class="ledger-ash">🔥 +${ashYield(card, c.up)}</span></div>`;
    }).join('') + (hidden
      ? `<div class="ledger-row ledger-more"><b>+ ${hidden} MORE ${rarity.toUpperCase()} CARDS</b><span class="ledger-text">every one of them fuel</span></div>`
      : '');
    return `<h3 class="ledger-head rarity-${rarity}">${rarity.toUpperCase()} — ${cards.length} CARDS</h3>${rows}`;
  }).join('');
  const s = run.stats;
  return `${topBar(run)}
  <div class="banner">${esc(heading)}</div>
  <main class="ledger-wrap">
    <section class="ledger-stats">
      <div class="stat-big"><b>${s.damage.toLocaleString('en-US')}</b><small>DAMAGE DEALT</small></div>
      <div class="stat-big"><b>${s.cardsPlayed}</b><small>CARDS BURNED</small></div>
      <div class="stat-big"><b>♨ ${s.ashEarned}</b><small>ASH EARNED</small></div>
      <div class="stat-big"><b>${s.kills}</b><small>FOES FELLED</small></div>
      <div class="stat-big"><b>${run.deck.length}</b><small>CARDS IN DECK</small></div>
      <div class="stat-big"><b>${run.relics.length} / 36</b><small>RELICS HELD</small></div>
      <div class="ledger-relics">${run.relics.map((id) => { const r = relicById(id); return `<span class="relic-chip big-chip" title="${esc(r.name)}: ${esc(r.text)}">${r.icon}</span>`; }).join('')}</div>
    </section>
    <section class="ledger-list">${groups}</section>
  </main>
  <div class="draft-foot"><button class="ghost-btn" data-action="continue">CONTINUE ▶</button></div>
  ${censusStrip()}`;
}

export function endScreen(run) {
  const s = run.stats;
  return `<header class="topbar"><div class="logo">ASH<span>DECK</span></div>
    <div class="rule-pill">🔥 ${ONE_RULE}</div></header>
  <div class="banner big-banner">${run.won ? '☀ THE FIRST FLAME IS YOURS — RUN WON' : '☠ THE ASH TAKES ANOTHER — RUN OVER'}</div>
  <main class="end-wrap">
    <div class="stat-big"><b>${s.damage.toLocaleString('en-US')}</b><small>DAMAGE DEALT</small></div>
    <div class="stat-big"><b>${s.cardsPlayed}</b><small>CARDS BURNED</small></div>
    <div class="stat-big"><b>♨ ${s.ashEarned}</b><small>ASH EARNED</small></div>
    <div class="stat-big"><b>FLOOR ${run.floor}/15</b><small>REACHED</small></div>
  </main>
  <div class="draft-foot"><button class="end-turn" data-action="restart">NEW RUN ▶</button></div>
  ${censusStrip()}`;
}
