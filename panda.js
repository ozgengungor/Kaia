/*
 * De panda — Mochi, de coach van de toetstraining.
 *
 * Zelfde idee als capybara.js, konijn.js en schaap.js: één SVG-tekening
 * waarvan alleen de ogen, de mond en een "extraatje" per stemming veranderen.
 * Het bewegen (deinen, knipperen, zwaaien) zit in styles.css, op de klassen
 * panda-svg, panda-ogen en panda-poot.
 *
 * Gebruik:  Panda.render(element, 'blij', 'Mochi', ['sjaal', 'muts'])
 * Stemmingen: 'blij' | 'denk' | 'juich' | 'troost' | 'zwaai'
 */

const Panda = (() => {
  const KLEUR = {
    wit: '#fdfcf8',
    witRand: '#e4dfd3',
    zwart: '#2c2b33',
    wang: '#f4a3b4',
    lijn: '#2c2b33',
    bamboe: '#6cbf5a',
    bamboeDonker: '#4a9a3c',
    blad: '#8fd47a'
  };

  // De ogen zitten in de zwarte vlekken: wit met een donkere pupil.
  const oog = (cx, cy, r = 6.5) => `
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff"/>
    <circle cx="${cx + 0.8}" cy="${cy + 0.8}" r="${r * 0.58}" fill="${KLEUR.lijn}"/>
    <circle cx="${cx + 2.2}" cy="${cy - 1.4}" r="${r * 0.22}" fill="#fff"/>`;
  const boogOog = (cx, cy) =>
    `<path d="M${cx - 6.5} ${cy + 1} q6.5 -9 13 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const lijn = (d) => `<path d="${d}" stroke="${KLEUR.lijn}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;

  // Een stengel bamboe met een blaadje, voor naast de panda.
  const BAMBOE = `
    <g transform="translate(30 120) rotate(-8)">
      <rect x="-5" y="-4" width="10" height="72" rx="4" fill="${KLEUR.bamboe}"/>
      <g stroke="${KLEUR.bamboeDonker}" stroke-width="2.6" stroke-linecap="round">
        <path d="M-5 18 h10"/><path d="M-5 42 h10"/>
      </g>
      <path d="M4 16 q16 -14 24 -6 q-12 2 -24 6 z" fill="${KLEUR.blad}"/>
      <path d="M-4 40 q-16 -12 -22 -3 q11 0 22 3 z" fill="${KLEUR.blad}"/>
    </g>`;

  // Alles binnen viewBox 0 0 200 200. Ogen op y≈90, mond op y≈114.
  const GEZICHTEN = {
    blij: {
      ogen: `<g class="panda-ogen">${oog(82, 90)}${oog(118, 90)}</g>`,
      mond: lijn('M93 113 q7 7 14 0'),
      extra: BAMBOE
    },
    denk: {
      ogen: `<g class="panda-ogen">${oog(84, 89)}${oog(120, 89)}</g>`,
      mond: lijn('M94 115 q7 -3 13 1'),
      extra: `
        <circle cx="164" cy="52" r="4.5" fill="#fff" opacity=".95"/>
        <circle cx="178" cy="35" r="10" fill="#fff" opacity=".95"/>
        <text x="178" y="40" font-size="13" font-family="sans-serif" font-weight="700" text-anchor="middle" fill="${KLEUR.lijn}">?</text>`
    },
    juich: {
      ogen: `${boogOog(82, 91)}${boogOog(118, 91)}`,
      mond: `<path d="M90 110 q10 16 20 0 z" fill="${KLEUR.lijn}"/>
        <path d="M95 117 q5 5 10 0" fill="#e88ba0"/>`,
      extra: `
        ${BAMBOE}
        <g stroke="#f0932b" stroke-width="4" stroke-linecap="round">
          <path d="M44 56 l-12 -8"/><path d="M156 56 l12 -8"/>
          <path d="M40 92 l-14 0"/><path d="M160 92 l14 0"/>
        </g>`
    },
    troost: {
      ogen: `<g class="panda-ogen">${oog(82, 92)}${oog(118, 92)}</g>`,
      mond: lijn('M93 117 q7 -5 14 0'),
      extra: ''
    },
    zwaai: {
      ogen: `<g class="panda-ogen">${oog(82, 90)}</g>${boogOog(118, 91)}`,
      mond: lijn('M92 112 q8 9 16 0'),
      extra: `
        <g transform="translate(160 128)">
          <g class="panda-poot">
            <rect x="-9" y="-34" width="18" height="40" rx="9" fill="${KLEUR.zwart}"/>
          </g>
        </g>`
    }
  };

  // Spulletjes die Mochi kan dragen (de verrassingen van mochi-reis.js).
  // Per plek één tegelijk; ze worden in deze volgorde over de panda getekend.
  const PLEKKEN = ['nek', 'gezicht', 'oren', 'hoofd'];
  const SPULLEN = {
    sjaal: { plek: 'nek', naam: 'een warme sjaal', emoji: '🧣', svg: `
      <path d="M54 128 Q100 150 146 128 L148 142 Q100 164 52 142 Z" fill="#d9534f"/>
      <path d="M70 136 l4 10 M90 141 l2 11 M110 141 l-2 11 M130 136 l-4 10" stroke="#fff" stroke-width="3" opacity=".7"/>
      <rect x="116" y="140" width="16" height="36" rx="5" fill="#d9534f" transform="rotate(-10 124 140)"/>
      <path d="M116 170 l18 -3" stroke="#fff" stroke-width="3" opacity=".7"/>` },
    vlinderdas: { plek: 'nek', naam: 'een vlinderdas', emoji: '🎀', svg: `
      <path d="M100 140 L78 128 L78 152 Z M100 140 L122 128 L122 152 Z" fill="#3b6fd8"/>
      <circle cx="100" cy="140" r="6" fill="#2a56b3"/>` },
    medaille: { plek: 'nek', naam: 'een gouden medaille', emoji: '🥇', svg: `
      <path d="M86 130 L100 158 L114 130" stroke="#3b6fd8" stroke-width="7" fill="none"/>
      <circle cx="100" cy="164" r="12" fill="#f6c445" stroke="#d9a21b" stroke-width="3"/>
      <path d="M100 157 l2.3 4.7 5.2 .8 -3.8 3.6 .9 5.1 -4.6 -2.4 -4.6 2.4 .9 -5.1 -3.8 -3.6 5.2 -.8 z" fill="#fff8d6"/>` },
    zonnebril: { plek: 'gezicht', naam: 'een coole zonnebril', emoji: '🕶️', svg: `
      <rect x="64" y="80" width="34" height="22" rx="9" fill="#1d1c22"/>
      <rect x="102" y="80" width="34" height="22" rx="9" fill="#1d1c22"/>
      <path d="M98 88 h4 M64 86 l-14 -6 M136 86 l14 -6" stroke="#1d1c22" stroke-width="4" stroke-linecap="round"/>
      <path d="M70 86 l8 -3 M108 86 l8 -3" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5"/>` },
    bril: { plek: 'gezicht', naam: 'een slimme bril', emoji: '👓', svg: `
      <circle cx="82" cy="90" r="15" fill="#fff" fill-opacity=".12" stroke="#8b5a2b" stroke-width="3.5"/>
      <circle cx="118" cy="90" r="15" fill="#fff" fill-opacity=".12" stroke="#8b5a2b" stroke-width="3.5"/>
      <path d="M97 88 q3 -4 6 0 M67 87 l-15 -6 M133 87 l15 -6" stroke="#8b5a2b" stroke-width="3.5" fill="none" stroke-linecap="round"/>` },
    koptelefoon: { plek: 'oren', naam: 'een koptelefoon', emoji: '🎧', svg: `
      <path d="M58 70 Q100 4 142 70" stroke="#4b4f5c" stroke-width="8" fill="none" stroke-linecap="round"/>
      <rect x="46" y="60" width="22" height="34" rx="9" fill="#e86a8a"/>
      <rect x="132" y="60" width="22" height="34" rx="9" fill="#e86a8a"/>` },
    oorwarmers: { plek: 'oren', naam: 'pluizige oorwarmers', emoji: '☁️', svg: `
      <path d="M64 50 Q100 18 136 50" stroke="#b58ad8" stroke-width="5" fill="none"/>
      <g fill="#f3e6ff" stroke="#c9a8ea" stroke-width="2.5">
        <circle cx="64" cy="58" r="20"/><circle cx="136" cy="58" r="20"/>
      </g>
      <g fill="#fff" opacity=".8"><circle cx="58" cy="52" r="5"/><circle cx="130" cy="52" r="5"/></g>` },
    strik: { plek: 'oren', naam: 'een roze strik', emoji: '🎀', svg: `
      <g transform="translate(140 46) rotate(20)">
        <path d="M0 0 L-18 -12 L-18 12 Z M0 0 L18 -12 L18 12 Z" fill="#f27aa0"/>
        <circle r="5.5" fill="#e0557f"/>
      </g>` },
    bloem: { plek: 'oren', naam: 'een bloem', emoji: '🌼', svg: `
      <g transform="translate(58 46)">
        <g fill="#fff6c9" stroke="#f2c84b" stroke-width="2">
          <circle cx="0" cy="-10" r="7"/><circle cx="9.5" cy="-3" r="7"/><circle cx="6" cy="8" r="7"/>
          <circle cx="-6" cy="8" r="7"/><circle cx="-9.5" cy="-3" r="7"/>
        </g>
        <circle r="6" fill="#f0932b"/>
      </g>` },
    muts: { plek: 'hoofd', naam: 'een muts met een pompon', emoji: '🧶', svg: `
      <path d="M50 80 Q50 32 100 32 Q150 32 150 80 Z" fill="#2f9e6e"/>
      <rect x="48" y="70" width="104" height="16" rx="8" fill="#237a55"/>
      <path d="M66 72 v12 M82 72 v12 M98 72 v12 M114 72 v12 M130 72 v12" stroke="#2f9e6e" stroke-width="3"/>
      <circle cx="100" cy="28" r="11" fill="#fdfcf8" stroke="#e4dfd3" stroke-width="2"/>` },
    kerstmuts: { plek: 'hoofd', naam: 'een kerstmuts', emoji: '🎅', svg: `
      <path d="M58 70 Q66 22 118 18 Q150 16 162 42 Q142 30 128 34 Q140 50 144 70 Z" fill="#d9534f"/>
      <rect x="52" y="64" width="96" height="16" rx="8" fill="#fdfcf8" stroke="#e4dfd3" stroke-width="2"/>
      <circle cx="162" cy="44" r="10" fill="#fdfcf8" stroke="#e4dfd3" stroke-width="2"/>` },
    kroon: { plek: 'hoofd', naam: 'een kroon', emoji: '👑', svg: `
      <path d="M68 60 L68 32 L84 46 L100 24 L116 46 L132 32 L132 60 Z" fill="#f6c445" stroke="#d9a21b" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="100" cy="50" r="5" fill="#e0557f"/><circle cx="82" cy="53" r="3.5" fill="#3b6fd8"/><circle cx="118" cy="53" r="3.5" fill="#3b6fd8"/>` },
    feesthoed: { plek: 'hoofd', naam: 'een feesthoedje', emoji: '🥳', svg: `
      <g transform="rotate(12 104 40)">
        <path d="M82 60 L104 8 L126 60 Z" fill="#8a6fe0"/>
        <path d="M93 34 L115 34 M87 48 L121 48" stroke="#f6c445" stroke-width="5"/>
        <circle cx="104" cy="8" r="7" fill="#f27aa0"/>
      </g>` },
    hogeHoed: { plek: 'hoofd', naam: 'een hoge hoed', emoji: '🎩', svg: `
      <rect x="72" y="10" width="56" height="46" rx="4" fill="#2c2b33"/>
      <rect x="72" y="42" width="56" height="9" fill="#d9534f"/>
      <ellipse cx="100" cy="57" rx="42" ry="8" fill="#2c2b33"/>` },
    pet: { plek: 'hoofd', naam: 'een pet', emoji: '🧢', svg: `
      <path d="M58 64 Q60 28 100 28 Q140 28 142 64 Z" fill="#3b6fd8"/>
      <path d="M104 58 Q152 50 174 64 Q146 74 104 66 Z" fill="#2a56b3"/>
      <circle cx="100" cy="30" r="4" fill="#2a56b3"/>` }
  };

  function spulletjes(aan) {
    const lijst = (aan || []).map((id) => SPULLEN[id]).filter(Boolean);
    return PLEKKEN.map((plek) => lijst.filter((s) => s.plek === plek).map((s) => s.svg).join('')).join('');
  }

  function svg(stemming, naam, aan) {
    const g = GEZICHTEN[stemming] || GEZICHTEN.blij;
    const zwaait = stemming === 'zwaai';
    return `
    <svg class="panda-svg" viewBox="0 0 200 200" role="img" aria-label="${naam} de panda">
      <ellipse cx="100" cy="192" rx="56" ry="7" fill="#000" opacity=".08"/>

      <!-- lijf met pootjes -->
      <ellipse cx="100" cy="150" rx="48" ry="40" fill="${KLEUR.wit}" stroke="${KLEUR.witRand}" stroke-width="2.5"/>
      <path d="M58 132 q42 -22 84 0 l0 10 q-42 -18 -84 0 z" fill="${KLEUR.zwart}"/>
      <ellipse cx="72" cy="182" rx="17" ry="11" fill="${KLEUR.zwart}"/>
      <ellipse cx="128" cy="182" rx="17" ry="11" fill="${KLEUR.zwart}"/>
      <ellipse cx="60" cy="152" rx="11" ry="20" transform="rotate(18 60 152)" fill="${KLEUR.zwart}"/>
      ${zwaait ? '' : `<ellipse cx="140" cy="152" rx="11" ry="20" transform="rotate(-18 140 152)" fill="${KLEUR.zwart}"/>`}

      <!-- kop met oren -->
      <circle cx="64" cy="58" r="17" fill="${KLEUR.zwart}"/>
      <circle cx="136" cy="58" r="17" fill="${KLEUR.zwart}"/>
      <ellipse cx="100" cy="96" rx="48" ry="42" fill="${KLEUR.wit}" stroke="${KLEUR.witRand}" stroke-width="2.5"/>

      <!-- de vlekken rond de ogen -->
      <ellipse cx="81" cy="92" rx="14" ry="18" transform="rotate(28 81 92)" fill="${KLEUR.zwart}"/>
      <ellipse cx="119" cy="92" rx="14" ry="18" transform="rotate(-28 119 92)" fill="${KLEUR.zwart}"/>

      <ellipse cx="68" cy="112" rx="7" ry="4.5" fill="${KLEUR.wang}" opacity=".6"/>
      <ellipse cx="132" cy="112" rx="7" ry="4.5" fill="${KLEUR.wang}" opacity=".6"/>
      <ellipse cx="100" cy="104" rx="7.5" ry="5" fill="${KLEUR.zwart}"/>
      <path d="M100 109 v3" stroke="${KLEUR.lijn}" stroke-width="2.6" stroke-linecap="round"/>

      ${g.ogen}
      ${g.mond}
      ${g.extra}
      ${spulletjes(aan)}
    </svg>`;
  }

  // aan: de ids van de spulletjes die Mochi draagt (zie SPULLEN).
  function render(el, stemming, naam, aan) {
    if (!el) return;
    el.dataset.stemming = stemming;
    el.innerHTML = svg(stemming, naam || 'Mochi', aan);
  }

  return { render, svg, SPULLEN, PLEKKEN };
})();

if (typeof module !== 'undefined') { module.exports = { Panda }; }
