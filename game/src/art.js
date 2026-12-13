// Character art: one hand-drawn SVG silhouette per archetype, so a
// knight, a wraith, a spider and a kiln read as different creatures
// at thumbnail size instead of the same robed ghost recolored.
// Every figure shares the ash-world language: a body gradient in the
// creature's own color, glowing eyes, a ground shadow, drifting
// embers, and an aura ring for elites and bosses.

const ARCHETYPE = {
  'pyre-knight': 'knight', 'char-knight': 'knight', 'ember-duelist': 'knight',
  'iron-warden': 'knight', 'pyre-inquisitor': 'knight',
  'soot-oracle': 'oracle', 'ash-wraith': 'oracle', 'ember-oracle': 'oracle',
  'grave-smith': 'smith', 'grave-smith-ghost': 'smith',
  'cinder-fox': 'fox', 'foxfire-matron': 'fox',
  'cinder-choir': 'choir', 'ash-priest': 'choir', 'pyre-cultist': 'choir',
  'cinder-monk': 'monk',
  'cinder-witch': 'witch',
  'soot-imp': 'imp', 'furnace-rat': 'rat', 'coal-hound': 'hound',
  'ember-bat': 'bat', 'smoke-serpent': 'serpent', 'kiln-spider': 'spider',
  'molten-slime': 'slime', 'ash-archer': 'archer', 'grave-lantern': 'lantern',
  'slag-golem': 'golem', 'soot-giant': 'golem', 'ashen-colossus': 'golem',
  'soot-dragon-whelp': 'dragon', 'kiln-king': 'kiln',
  'ashen-throne': 'throne', 'world-kiln': 'kiln', 'first-flame': 'flame',
};

const eye = (x, y, r = 3.4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffe9a8"/><circle cx="${x}" cy="${y}" r="${r * 2.1}" fill="#ffb35c" opacity="0.35"/>`;
const embers = (seed) => [0, 1, 2, 3, 4].map((i) => {
  const x = 18 + ((seed * 37 + i * 29) % 124);
  const y = 30 + ((seed * 53 + i * 41) % 110);
  return `<circle cx="${x}" cy="${y}" r="${1.6 + (i % 3) * 0.7}" fill="#ffb35c" opacity="${0.35 + (i % 3) * 0.2}"/>`;
}).join('');

function knight(c, g, uid) {
  return `
  <path d="M52 58 Q30 110 38 156 L66 146 L62 70 Z" fill="#3a1220"/>
  <path d="M108 58 Q130 110 122 156 L94 146 L98 70 Z" fill="#3a1220"/>
  <path d="M80 14 Q96 30 94 52 L66 52 Q64 30 80 14Z" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  <path d="M80 14 Q88 2 102 4 Q92 12 92 24 Q84 16 80 14Z" fill="#ffcf5c"/>
  <path d="M68 40 L92 40 L92 47 L84 47 L84 58 L76 58 L76 47 L68 47Z" fill="#1a0b10"/>
  ${eye(73, 43.5, 2.2)}${eye(87, 43.5, 2.2)}
  <circle cx="52" cy="66" r="15" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  <circle cx="108" cy="66" r="15" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  <path d="M58 58 L102 58 L108 118 L80 132 L52 118Z" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  <path d="M80 66 L80 124 M60 88 L100 88" stroke="#fff3d6" stroke-width="2.4" opacity="0.55"/>
  <text x="80" y="112" text-anchor="middle" font-size="24" fill="#ffe9a8">${g}</text>
  <path d="M112 78 L146 34 L152 40 L122 90Z" fill="#e8ecf4" stroke="#9aa7bd" stroke-width="2"/>
  <path d="M104 92 L124 74" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/>
  <path d="M22 78 L52 70 L52 108 Q52 128 37 138 Q22 128 22 108Z" fill="#2b1626" stroke="${c}" stroke-width="3"/>
  <path d="M37 84 Q46 96 37 110 Q28 96 37 84Z" fill="#ff9a3c"/>
  <path d="M62 132 L60 156 L74 156 L76 136 M84 136 L86 156 L100 156 L98 132" fill="#241016" stroke="${c}" stroke-width="2.4"/>`;
}

function oracle(c, g, uid) {
  return `
  <path d="M80 8 Q104 34 100 66 L112 156 L92 144 L80 158 L68 144 L48 156 L60 66 Q56 34 80 8Z" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  <ellipse cx="80" cy="52" rx="19" ry="23" fill="#120812"/>
  <path d="M90 34 A15 15 0 1 0 90 62 A12 12 0 1 1 90 34Z" fill="#ffe9a8"/>
  ${eye(72, 54, 2.6)}${eye(88, 54, 2.6)}
  <path d="M62 84 Q80 96 98 84 L102 104 Q80 116 58 104Z" fill="#1d0f24" stroke="${c}" stroke-width="2.4"/>
  <text x="80" y="128" text-anchor="middle" font-size="22" fill="#ffe9a8">${g}</text>
  <path d="M118 44 L124 152" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/>
  <circle cx="117" cy="34" r="13" fill="#2b1626" stroke="${c}" stroke-width="3"/>
  <circle cx="117" cy="34" r="6" fill="#ffe9a8"/>
  <path d="M104 66 Q118 78 120 96" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
}

function smith(c, g, uid) {
  return `
  <path d="M44 62 Q80 44 116 62 L122 118 L96 130 L94 156 L66 156 L64 130 L38 118Z" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  <circle cx="80" cy="42" r="19" fill="#e8b08a" stroke="${c}" stroke-width="3"/>
  <path d="M62 50 Q80 92 98 50 Q90 66 80 64 Q70 66 62 50Z" fill="#5a3a22"/>
  ${eye(73, 40, 2.4)}${eye(87, 40, 2.4)}
  <path d="M60 30 Q80 16 100 30 L100 24 Q80 10 60 24Z" fill="#3a2a1c"/>
  <path d="M58 74 L102 74 L98 124 L62 124Z" fill="#4a2c18" stroke="#2b1a0e" stroke-width="2.4"/>
  <text x="80" y="108" text-anchor="middle" font-size="24" fill="#ffe9a8">${g}</text>
  <path d="M112 70 Q132 52 128 30" stroke="#e8b08a" stroke-width="11" fill="none" stroke-linecap="round"/>
  <path d="M126 34 L146 12" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/>
  <rect x="132" y="2" width="26" height="15" rx="3" transform="rotate(42 145 9)" fill="#9aa7bd" stroke="#5c6a80" stroke-width="2"/>
  <path d="M48 138 L112 138 L104 148 L92 148 L92 156 L68 156 L68 148 L56 148Z" fill="#39424f" stroke="#9aa7bd" stroke-width="2.4"/>
  <circle cx="80" cy="132" r="5" fill="#ffcf5c"/>`;
}

function fox(c, g, uid) {
  return `
  <path d="M96 118 Q140 128 146 84 Q128 96 116 84 Q128 116 104 128Z" fill="#ffcf5c" opacity="0.9"/>
  <path d="M92 130 Q128 148 142 116 Q122 122 110 108 Q118 134 96 140Z" fill="${c}"/>
  <path d="M58 84 Q80 70 102 84 L106 140 L88 150 L80 140 L72 150 L54 140Z" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  <path d="M54 44 L48 12 L74 30Z" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  <path d="M106 44 L112 12 L86 30Z" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  <path d="M56 36 L53 20 L68 30Z M104 36 L107 20 L92 30Z" fill="#2b1626"/>
  <ellipse cx="80" cy="52" rx="27" ry="24" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  <path d="M62 62 Q80 84 98 62 Q92 78 80 80 Q68 78 62 62Z" fill="#fff3d6"/>
  <circle cx="80" cy="72" r="3.6" fill="#1a0b10"/>
  ${eye(68, 50, 2.8)}${eye(92, 50, 2.8)}
  <path d="M58 84 Q80 96 102 84 L104 96 Q80 108 56 96Z" fill="#2b1626"/>
  <text x="80" y="128" text-anchor="middle" font-size="20" fill="#ffe9a8">${g}</text>`;
}

function choir(c, g, uid) {
  return `
  <ellipse cx="80" cy="16" rx="26" ry="7" fill="none" stroke="#ffcf5c" stroke-width="3.4"/>
  <path d="M80 24 L98 58 L62 58Z" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  <text x="80" y="52" text-anchor="middle" font-size="17" fill="#ffe9a8">${g}</text>
  <ellipse cx="80" cy="70" rx="16" ry="14" fill="#f2d7c4"/>
  ${eye(74, 68, 2.2)}${eye(86, 68, 2.2)}
  <ellipse cx="80" cy="78" rx="4.4" ry="5.6" fill="#7a2436"/>
  <path d="M56 86 Q80 76 104 86 L114 156 L94 146 L80 158 L66 146 L46 156Z" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  <path d="M80 88 L80 148 M64 104 L96 104" stroke="#ffcf5c" stroke-width="3" opacity="0.8"/>
  <path d="M40 96 L34 140 M120 96 L126 140" stroke="${c}" stroke-width="8" stroke-linecap="round"/>
  <rect x="28" y="128" width="11" height="22" rx="2" fill="#fff3d6"/>
  <path d="M33 118 Q39 126 33 130 Q28 126 33 118Z" fill="#ff9a3c"/>
  <rect x="121" y="128" width="11" height="22" rx="2" fill="#fff3d6"/>
  <path d="M126 118 Q132 126 126 130 Q121 126 126 118Z" fill="#ff9a3c"/>`;
}

function monk(c, g, uid) {
  return `
  <path d="M80 16 Q104 40 98 70 L110 156 L90 145 L80 158 L70 145 L50 156 L62 70 Q56 40 80 16Z" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  <ellipse cx="80" cy="54" rx="17" ry="20" fill="#160b12"/>
  ${eye(73, 52, 2.6)}${eye(87, 52, 2.6)}
  <path d="M70 66 Q80 72 90 66" stroke="#ffe9a8" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  ${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${62 + i * 7.2}" cy="${88 + Math.sin(i / 5 * Math.PI) * 9}" r="3.4" fill="#8a5a2b" stroke="#ffcf5c" stroke-width="1.2"/>`).join('')}
  <text x="80" y="128" text-anchor="middle" font-size="22" fill="#ffe9a8">${g}</text>
  <path d="M52 96 Q66 112 78 110 M108 96 Q94 112 82 110" stroke="${c}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
}

function witch(c, g, uid) {
  return `
  <path d="M80 4 L96 46 L64 46Z" fill="#241016" stroke="${c}" stroke-width="3"/>
  <ellipse cx="80" cy="48" rx="34" ry="7" fill="#241016" stroke="${c}" stroke-width="3"/>
  <ellipse cx="80" cy="64" rx="16" ry="15" fill="#cfe3c0"/>
  ${eye(74, 62, 2.3)}${eye(86, 62, 2.3)}
  <path d="M72 74 Q80 68 88 74" stroke="#3a4a2a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <path d="M58 82 Q80 72 102 82 L112 156 L92 146 L80 158 L68 146 L48 156Z" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  <text x="80" y="122" text-anchor="middle" font-size="22" fill="#ffe9a8">${g}</text>
  <path d="M116 70 L132 150" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/>
  <path d="M132 150 L118 162 M132 150 L132 164 M132 150 L146 160" stroke="#d9a441" stroke-width="4" stroke-linecap="round"/>`;
}

function imp(c, g, uid) {
  return `
  <path d="M52 84 Q22 70 16 40 Q40 48 56 66Z M108 84 Q138 70 144 40 Q120 48 104 66Z" fill="#2b1626" stroke="${c}" stroke-width="2.6"/>
  <path d="M58 40 Q44 22 34 26 Q46 34 48 48Z M102 40 Q116 22 126 26 Q114 34 112 48Z" fill="#ffcf5c"/>
  <ellipse cx="80" cy="58" rx="26" ry="24" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  ${eye(69, 54, 3)}${eye(91, 54, 3)}
  <path d="M64 70 Q80 82 96 70 L90 76 L84 70 L78 77 L72 70Z" fill="#fff3d6"/>
  <path d="M60 84 Q80 76 100 84 L104 128 L86 138 L80 128 L74 138 L56 128Z" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  <text x="80" y="116" text-anchor="middle" font-size="19" fill="#ffe9a8">${g}</text>
  <path d="M104 124 Q132 134 128 152 L118 142 L132 140 Q124 126 104 124Z" fill="${c}"/>`;
}

function hound(c, g, uid) {
  return `
  <path d="M118 96 Q146 84 144 58 Q130 74 116 78Z" fill="#ff9a3c"/>
  <path d="M34 104 Q40 78 78 76 L116 80 Q128 96 118 112 L44 116 Q32 114 34 104Z" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  <path d="M44 78 L30 52 L52 62 L58 40 L70 64 Q52 88 44 78Z" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  <path d="M34 66 L14 78 L30 88 Q40 78 34 66Z" fill="#2b1626" stroke="${c}" stroke-width="2.6"/>
  ${eye(46, 66, 2.8)}
  <path d="M20 84 L26 92 L32 85" fill="#fff3d6"/>
  <path d="M52 114 L50 148 M70 115 L70 148 M102 114 L104 148 M116 110 L120 148" stroke="${c}" stroke-width="8" stroke-linecap="round"/>
  <path d="M58 84 Q80 76 104 84" stroke="#ffcf5c" stroke-width="4" fill="none"/>
  <text x="82" y="106" text-anchor="middle" font-size="18" fill="#ffe9a8">${g}</text>`;
}

function rat(c, g, uid) {
  return `
  <path d="M112 118 Q152 128 150 152 Q128 138 108 132Z" fill="#c98a7a"/>
  <ellipse cx="76" cy="106" rx="46" ry="32" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  <circle cx="48" cy="72" r="13" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  <circle cx="48" cy="72" r="6" fill="#f2a7a7"/>
  <path d="M40 92 L12 106 L38 118 Q30 104 40 92Z" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  ${eye(44, 98, 2.8)}
  <path d="M16 108 L8 104 M16 112 L8 114" stroke="#fff3d6" stroke-width="2"/>
  <path d="M52 134 L50 150 M96 134 L98 150" stroke="${c}" stroke-width="7" stroke-linecap="round"/>
  <text x="84" y="114" text-anchor="middle" font-size="18" fill="#ffe9a8">${g}</text>`;
}

function bat(c, g, uid) {
  return `
  <path d="M62 66 Q18 34 6 66 Q22 66 24 84 Q38 74 44 92 Q54 80 64 90Z" fill="#2b1626" stroke="${c}" stroke-width="3"/>
  <path d="M98 66 Q142 34 154 66 Q138 66 136 84 Q122 74 116 92 Q106 80 96 90Z" fill="#2b1626" stroke="${c}" stroke-width="3"/>
  <path d="M66 44 L60 18 L78 34Z M94 44 L100 18 L82 34Z" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  <ellipse cx="80" cy="78" rx="24" ry="38" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  ${eye(71, 62, 2.8)}${eye(89, 62, 2.8)}
  <path d="M68 78 Q80 86 92 78 L86 88 L80 80 L74 88Z" fill="#fff3d6"/>
  <text x="80" y="112" text-anchor="middle" font-size="17" fill="#ffe9a8">${g}</text>
  <path d="M70 116 L66 130 M90 116 L94 130" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`;
}

function serpent(c, g, uid) {
  return `
  <path d="M34 148 Q80 128 126 148 L126 158 Q80 142 34 158Z" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  <path d="M48 140 Q44 108 78 104 Q112 100 104 74 Q98 54 76 56" fill="none" stroke="${c}" stroke-width="17" stroke-linecap="round"/>
  <path d="M48 140 Q44 108 78 104 Q112 100 104 74 Q98 54 76 56" fill="none" stroke="#0f1a22" stroke-width="17" stroke-dasharray="4 14" opacity="0.45" stroke-linecap="round"/>
  <ellipse cx="68" cy="52" rx="20" ry="15" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  ${eye(60, 48, 2.8)}${eye(76, 48, 2.8)}
  <path d="M50 58 L34 64 L42 68 L32 74" stroke="#ff4d6d" stroke-width="3" fill="none" stroke-linecap="round"/>
  <text x="82" y="130" text-anchor="middle" font-size="18" fill="#ffe9a8">${g}</text>`;
}

function spider(c, g, uid) {
  const legs = [0, 1, 2, 3].map((i) => {
    const y = 74 + i * 17;
    return `<path d="M58 ${y} Q26 ${y - 16} 14 ${y + 22}" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/>
            <path d="M102 ${y} Q134 ${y - 16} 146 ${y + 22}" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  }).join('');
  return `${legs}
  <ellipse cx="80" cy="112" rx="34" ry="38" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  <circle cx="80" cy="66" r="21" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  ${eye(70, 60, 2.6)}${eye(90, 60, 2.6)}${eye(63, 70, 1.9)}${eye(97, 70, 1.9)}
  <path d="M68 78 L74 90 L80 79 L86 90 L92 78" fill="#fff3d6"/>
  <path d="M62 104 Q80 92 98 104 M60 124 Q80 112 100 124" stroke="#ffcf5c" stroke-width="3" fill="none" opacity="0.85"/>
  <text x="80" y="120" text-anchor="middle" font-size="17" fill="#ffe9a8">${g}</text>`;
}

function slime(c, g, uid) {
  return `
  <path d="M80 34 Q118 66 124 112 Q126 146 92 152 L68 152 Q34 146 36 112 Q42 66 80 34Z" fill="url(#${uid})" stroke="${c}" stroke-width="3" opacity="0.96"/>
  <circle cx="80" cy="108" r="17" fill="#ffcf5c" opacity="0.9"/>
  <circle cx="80" cy="108" r="8" fill="#fff3d6"/>
  ${eye(63, 82, 3)}${eye(97, 82, 3)}
  <path d="M66 96 Q80 104 94 96" stroke="#2b0f08" stroke-width="3.4" fill="none" stroke-linecap="round"/>
  <circle cx="52" cy="66" r="6" fill="#fff3d6" opacity="0.5"/><circle cx="108" cy="58" r="4.4" fill="#fff3d6" opacity="0.5"/>
  <circle cx="100" cy="130" r="5" fill="#fff3d6" opacity="0.4"/>
  <text x="80" y="52" text-anchor="middle" font-size="16" fill="#ffe9a8">${g}</text>`;
}

function archer(c, g, uid) {
  return `
  <path d="M80 18 Q102 40 96 68 L106 156 L88 146 L80 158 L72 146 L54 156 L64 68 Q58 40 80 18Z" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  <ellipse cx="80" cy="54" rx="16" ry="19" fill="#101a1c"/>
  ${eye(73, 52, 2.5)}${eye(87, 52, 2.5)}
  <path d="M104 30 Q138 78 104 128" fill="none" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/>
  <path d="M104 30 L104 128" stroke="#fff3d6" stroke-width="2"/>
  <path d="M62 79 L122 79" stroke="#e8ecf4" stroke-width="3.4"/>
  <path d="M122 79 L110 72 L112 79 L110 86Z" fill="#e8ecf4"/>
  <path d="M62 79 L52 70 M62 79 L52 88" stroke="#ff4d6d" stroke-width="4" stroke-linecap="round"/>
  <text x="80" y="124" text-anchor="middle" font-size="19" fill="#ffe9a8">${g}</text>`;
}

function lantern(c, g, uid) {
  return `
  <path d="M80 8 L80 26 M58 26 Q80 12 102 26" stroke="#8a5a2b" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M52 34 L108 34 L100 52 L60 52Z" fill="#2b2118" stroke="${c}" stroke-width="3"/>
  <path d="M60 52 L100 52 L106 122 L54 122Z" fill="#3a2a12" stroke="${c}" stroke-width="3"/>
  <path d="M80 62 Q96 84 80 108 Q64 84 80 62Z" fill="#ff9a3c"/>
  <path d="M80 76 Q90 90 80 102 Q70 90 80 76Z" fill="#ffe9a8"/>
  ${eye(68, 70, 2.2)}${eye(92, 70, 2.2)}
  <path d="M60 52 L66 122 M100 52 L94 122 M54 88 L106 88" stroke="${c}" stroke-width="2.6" opacity="0.8"/>
  <path d="M54 122 L106 122 L98 138 L62 138Z" fill="#2b2118" stroke="${c}" stroke-width="3"/>
  <text x="80" y="156" text-anchor="middle" font-size="16" fill="#ffe9a8">${g}</text>`;
}

function golem(c, g, uid) {
  return `
  <path d="M30 66 L52 58 L54 118 L34 124Z M130 66 L108 58 L106 118 L126 124Z" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  <circle cx="40" cy="130" r="13" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  <circle cx="120" cy="130" r="13" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  <path d="M50 52 L110 52 L118 128 L96 140 L92 156 L68 156 L64 140 L42 128Z" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  <rect x="64" y="24" width="32" height="28" rx="6" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  ${eye(73, 38, 2.5)}${eye(87, 38, 2.5)}
  <path d="M80 66 L72 88 L86 100 L76 124" stroke="#ff9a3c" stroke-width="3.4" fill="none" stroke-linejoin="round"/>
  <path d="M56 78 L70 86 M104 74 L92 88" stroke="#ff9a3c" stroke-width="2.6"/>
  <circle cx="80" cy="94" r="7" fill="#ffcf5c"/>
  <text x="80" y="128" text-anchor="middle" font-size="17" fill="#ffe9a8">${g}</text>`;
}

function dragon(c, g, uid) {
  return `
  <path d="M60 70 Q16 44 8 84 Q30 82 34 104 Q48 90 62 100Z" fill="#241a3a" stroke="${c}" stroke-width="3"/>
  <path d="M100 70 Q144 44 152 84 Q130 82 126 104 Q112 90 98 100Z" fill="#241a3a" stroke="${c}" stroke-width="3"/>
  <path d="M104 128 Q140 140 146 158 Q118 150 100 142Z" fill="${c}"/>
  <path d="M58 78 Q80 64 102 78 L106 140 L88 152 L80 142 L72 152 L54 140Z" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  <path d="M68 92 Q80 86 92 92 L90 134 Q80 140 70 134Z" fill="#e8dcc0" opacity="0.85"/>
  <path d="M62 44 Q48 24 36 28 Q50 38 52 52Z M98 44 Q112 24 124 28 Q110 38 108 52Z" fill="#e8dcc0"/>
  <ellipse cx="80" cy="56" rx="25" ry="22" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  <path d="M64 68 Q80 80 96 68 L90 76 L84 69 L78 77 L72 69Z" fill="#fff3d6"/>
  ${eye(69, 52, 2.8)}${eye(91, 52, 2.8)}
  <circle cx="74" cy="64" r="2" fill="#1a0b10"/><circle cx="86" cy="64" r="2" fill="#1a0b10"/>
  <text x="80" y="116" text-anchor="middle" font-size="16" fill="#7a4a12">${g}</text>`;
}

function kiln(c, g, uid) {
  return `
  <rect x="98" y="14" width="20" height="42" fill="#3a2a22" stroke="${c}" stroke-width="3"/>
  <circle cx="108" cy="10" r="7" fill="#8d99ae" opacity="0.65"/><circle cx="118" cy="2" r="5" fill="#8d99ae" opacity="0.45"/>
  <path d="M80 34 Q122 56 126 110 L128 152 L32 152 L34 110 Q38 56 80 34Z" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  <path d="M44 84 L116 84 M40 116 L120 116" stroke="#241016" stroke-width="3" opacity="0.55"/>
  <path d="M60 152 L60 116 Q80 98 100 116 L100 152Z" fill="#1a0b08" stroke="#ff9a3c" stroke-width="3"/>
  <path d="M80 112 Q94 130 80 148 Q66 130 80 112Z" fill="#ff9a3c"/>
  <path d="M80 126 Q88 136 80 146 Q72 136 80 126Z" fill="#ffe9a8"/>
  ${eye(58, 66, 2.8)}${eye(102, 66, 2.8)}
  <text x="80" y="74" text-anchor="middle" font-size="18" fill="#ffe9a8">${g}</text>`;
}

function throne(c, g, uid) {
  return `
  <path d="M44 156 L44 40 L60 62 L80 22 L100 62 L116 40 L116 156Z" fill="#241016" stroke="${c}" stroke-width="3.4"/>
  <path d="M56 146 L56 66 L80 44 L104 66 L104 146Z" fill="url(#${uid})" opacity="0.9"/>
  <circle cx="80" cy="58" r="12" fill="#ffcf5c"/>
  <text x="80" y="66" text-anchor="middle" font-size="17" fill="#7a2436">${g}</text>
  <ellipse cx="80" cy="96" rx="17" ry="20" fill="#160b12"/>
  ${eye(73, 92, 2.8)}${eye(87, 92, 2.8)}
  <path d="M62 122 Q80 108 98 122 L104 152 L56 152Z" fill="#160b12" stroke="${c}" stroke-width="2.6"/>
  <path d="M36 118 L56 112 L56 146 L36 146Z M124 118 L104 112 L104 146 L124 146Z" fill="#241016" stroke="${c}" stroke-width="3"/>
  <circle cx="46" cy="106" r="7" fill="#ffcf5c"/><circle cx="114" cy="106" r="7" fill="#ffcf5c"/>`;
}

function flame(c, g, uid) {
  return `
  <path d="M80 4 Q96 34 118 52 Q136 84 118 122 Q104 152 80 156 Q56 152 42 122 Q24 84 44 50 Q58 34 62 16 Q72 34 80 40 Q76 20 80 4Z" fill="url(#${uid})" stroke="${c}" stroke-width="3"/>
  <path d="M80 52 Q98 78 96 108 Q94 134 80 140 Q66 134 64 108 Q62 78 80 52Z" fill="#ffcf5c" opacity="0.92"/>
  <path d="M80 86 Q90 102 86 120 Q82 130 80 130 Q78 130 74 120 Q70 102 80 86Z" fill="#fff3d6"/>
  ${eye(68, 78, 3)}${eye(92, 78, 3)}
  <text x="80" y="34" text-anchor="middle" font-size="17" fill="#08303c">${g}</text>`;
}

const DRAW = { knight, oracle, smith, fox, choir, monk, witch, imp, hound, rat, bat, serpent, spider, slime, archer, lantern, golem, dragon, kiln, throne, flame };

// def: {id, color, glyph, tier} for foes, {id, color, glyph} for heroes.
export function figureSvg(def, cls) {
  const kind = ARCHETYPE[def.id] || 'oracle';
  const uid = `fig-${def.id}`;
  const seed = [...def.id].reduce((a, ch) => a + ch.charCodeAt(0), 0);
  const aura = def.tier === 'boss'
    ? `<circle cx="80" cy="82" r="74" fill="none" stroke="${def.color}" stroke-width="2.4" stroke-dasharray="6 7" opacity="0.75"/><circle cx="80" cy="82" r="66" fill="${def.color}" opacity="0.1"/>`
    : def.tier === 'elite'
      ? `<circle cx="80" cy="84" r="70" fill="${def.color}" opacity="0.09"/><circle cx="80" cy="84" r="70" fill="none" stroke="${def.color}" stroke-width="1.8" opacity="0.45"/>`
      : '';
  return `<svg class="${cls}" viewBox="0 0 160 168" aria-hidden="true">
    <defs><linearGradient id="${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${def.color}"/><stop offset="0.62" stop-color="${def.color}" stop-opacity="0.55"/><stop offset="1" stop-color="#1a0f14"/>
    </linearGradient></defs>
    ${aura}
    <ellipse cx="80" cy="158" rx="46" ry="8" fill="#000" opacity="0.5"/>
    ${DRAW[kind](def.color, def.glyph, uid)}
    ${embers(seed)}
  </svg>`;
}

// The arena backdrop: a burned skyline under a swollen ember moon,
// ruined towers, and a cracked ash floor — painted once behind the
// fighters so the cover reads as a place, not a void.
export function arenaBackdrop() {
  const towers = [40, 150, 300, 470, 640, 820, 990, 1140].map((x, i) => {
    const h = 90 + ((i * 67) % 130);
    const w = 54 + ((i * 31) % 40);
    return `<path d="M${x} 300 L${x} ${300 - h} L${x + w * 0.4} ${300 - h - 16} L${x + w} ${300 - h + 8} L${x + w} 300Z" fill="#170a12"/>
      <rect x="${x + w * 0.32}" y="${300 - h + 26}" width="7" height="11" fill="#ffb35c" opacity="0.75"/>
      <rect x="${x + w * 0.6}" y="${300 - h + 52}" width="6" height="9" fill="#ff7a2f" opacity="0.55"/>`;
  }).join('');
  const sparks = Array.from({ length: 42 }, (_, i) => {
    const x = (i * 173) % 1280;
    const y = 30 + ((i * 97) % 250);
    return `<circle cx="${x}" cy="${y}" r="${1.3 + (i % 3) * 0.8}" fill="#ffb35c" opacity="${0.25 + (i % 4) * 0.16}"/>`;
  }).join('');
  return `<svg class="arena-bg" viewBox="0 0 1280 340" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#12060e"/><stop offset="0.55" stop-color="#33101c"/><stop offset="1" stop-color="#5c1f16"/>
      </linearGradient>
      <radialGradient id="moon" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#ffe9a8"/><stop offset="0.72" stop-color="#ff9a3c"/><stop offset="1" stop-color="#ff7a2f" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="1280" height="340" fill="url(#sky)"/>
    <circle cx="640" cy="150" r="150" fill="url(#moon)" opacity="0.5"/>
    <circle cx="640" cy="150" r="74" fill="#ffcf5c" opacity="0.9"/>
    <circle cx="612" cy="128" r="13" fill="#ff9a3c" opacity="0.55"/><circle cx="668" cy="172" r="9" fill="#ff9a3c" opacity="0.5"/>
    <path d="M0 300 L180 218 L340 282 L520 206 L700 286 L880 214 L1060 284 L1280 226 L1280 340 L0 340Z" fill="#200b14"/>
    ${towers}
    <path d="M0 300 L1280 300 L1280 340 L0 340Z" fill="#140810"/>
    <path d="M60 322 L300 314 L520 326 L760 316 L1020 328 L1240 318" stroke="#ff7a2f" stroke-width="2.4" fill="none" opacity="0.65"/>
    <path d="M200 334 L430 326 L700 336 L980 328" stroke="#ffb35c" stroke-width="1.8" fill="none" opacity="0.5"/>
    ${sparks}
  </svg>`;
}
