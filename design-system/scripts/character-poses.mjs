// Draws every character in every pose from shared parts, so the sheets stay "on model".
// Bodies come from assets/characters/*.svg (Figma exports); the host "F" is drawn here.
// Run build-poses.mjs to write each pose to assets/characters/poses/.
export const CHARACTERS = ['fan', 'bean', 'bloom', 'peak'];
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const INK = '#343433', RED = '#FF5310', PEACH = '#FFCF7B', GREEN = '#44C67F', ORANGE = '#FF6D00', WHITE = '#FFFFFF';
const LIMB = 8.1, FACE = 4.06;

/** Body parts of an exported character: coloured fills that are not feet (evenodd), face ink or blush. */
function bodyFrom(file) {
  const svg = readFileSync(file, 'utf8');
  return [...svg.matchAll(/<path ([^>]*)\/>/g)].map((m) => m[1])
    .filter((a) => /fill="#/.test(a) && !/evenodd/.test(a) && !/fill="(#343433|white)"/.test(a))
    .map((a) => `<path ${a.replace(/ stroke[^ ]*="[^"]*"/g, '')}/>`).join('');
}

/**
 * Anchors are in each body's own coordinates: hips (legs), shoulders (arms), eyes, mouth, blush.
 * `cx` is the body's visual centre; `bottom` the lowest point of the body.
 */
export function cast(root) {
  const a = (n) => bodyFrom(join(root, 'assets', 'characters', `${n}.svg`));
  return {
    bean: { body: a('bean'), cx: 59, hw: 58, top: 0, bottom: 102, feet: RED,
      hips: [49, 66], hipY: 96, shoulders: [[10, 74], [108, 78]], eyes: [[45, 57], [67, 59]], mouth: [56, 68], blush: [[30, 63], [80, 70]] },
    bloom: { body: a('bloom'), cx: 56, hw: 56, top: 0, bottom: 106, feet: PEACH,
      hips: [44, 66], hipY: 98, shoulders: [[10, 62], [104, 66]], eyes: [[38, 53], [62, 55]], mouth: [50, 64], blush: [[24, 63], [76, 66]] },
    peak: { body: a('peak'), cx: 52, hw: 46, top: 0, bottom: 100, feet: GREEN,
      hips: [42, 62], hipY: 95, shoulders: [[14, 78], [92, 80]], eyes: [[41, 59], [62, 61]], mouth: [51, 70], blush: [[26, 64], [75, 69]] },
    fan: { body: fanBody(), cx: 53, hw: 49, top: 0, bottom: 102, feet: GREEN, bigEyes: true,
      hips: [26, 46], hipY: 98, shoulders: [[16, 56], [86, 56]], eyes: [[41, 22], [65, 22]], mouth: [53, 32], blush: [[26, 31], [80, 31]] },
  };
}

/** The host: the letter F as a body. Head = top bar (peach), middle bar + stem = orange body. */
function fanBody() {
  return `<rect x="12" y="40" width="78" height="30" rx="14" fill="${ORANGE}"/>` +
    `<rect x="12" y="56" width="46" height="46" rx="15" fill="${ORANGE}"/>` +
    `<g transform="rotate(-3 53 22)"><rect x="4" y="2" width="98" height="42" rx="21" fill="${PEACH}"/>` +
    `<rect x="14" y="8" width="26" height="6" rx="3" fill="${WHITE}" opacity=".45"/></g>`;
}

const line = (d, c = INK, w = LIMB) => `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none" vector-effect="non-scaling-stroke"/>`;
const dot = (x, y, r, c = INK, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${extra}/>`;

// ── Faces ──────────────────────────────────────────────────────────────────
function eyes(ch, kind, [l, r], look = [0, 0]) {
  const [lx, ly] = l, [rx, ry] = r;
  if (kind === 'arc') return [l, r].map(([x, y]) => line(`M${x - 6} ${y + 2}q6-8 12 0`, INK, FACE)).join('');
  if (kind === 'closed') return [l, r].map(([x, y]) => line(`M${x - 6} ${y}q6 6 12 0`, INK, FACE)).join('');
  if (ch.bigEyes) {
    return [l, r].map(([x, y]) => dot(x, y, 8.5, WHITE) + dot(x + 1 + look[0], y + 1 + look[1], 4.8) + dot(x + 2.5 + look[0], y - 1 + look[1], 1.4, WHITE)).join('');
  }
  const rr = kind === 'wide' ? 4.6 : 3.8;
  return dot(lx + look[0], ly + look[1], rr) + dot(rx + look[0], ry + look[1], rr) +
    (kind === 'wide' ? dot(lx + 1.4, ly - 1.4, 1.3, WHITE) + dot(rx + 1.4, ry - 1.4, 1.3, WHITE) : '');
}
function mouth(kind, [x, y]) {
  switch (kind) {
    case 'smile': return line(`M${x - 6} ${y - 1}q6 6 12 0`, INK, FACE);
    case 'open': return `<path d="M${x - 8} ${y - 2}h16a8 8 0 0 1-16 0Z" fill="${INK}"/><path d="M${x - 4} ${y + 3.6}a4 2.6 0 0 1 8 0 7 7 0 0 1-8 0Z" fill="${RED}"/>`;
    case 'wavy': return line(`M${x - 8} ${y + 1}q2-3 4 0t4 0 4 0 4 0`, INK, FACE * 0.8);
    case 'o': return `<ellipse cx="${x}" cy="${y + 1}" rx="3" ry="3.6" fill="${INK}"/>`;
    case 'flat': return line(`M${x - 5} ${y + 1}l10-2`, INK, FACE);
    default: return '';
  }
}

// ── Limbs ──────────────────────────────────────────────────────────────────
function leg(ch, i, [kx, ky], [ax, ay], footDir, groundY) {
  const hx = ch.hips[i], hy = ch.hipY;
  const ankle = [hx + ax, Math.min(hy + ay, groundY - 4)];
  return line(`M${hx} ${hy}Q${hx + kx} ${hy + ky} ${ankle[0]} ${ankle[1]}`) +
    line(`M${ankle[0]} ${ankle[1]}h${footDir * 11}`, ch.feet, 10);
}
function arm(ch, i, elbow, hand) {
  const [sx, sy] = ch.shoulders[i];
  const h = typeof hand === 'function' ? hand(ch) : [sx + hand[0], sy + hand[1]];
  return line(`M${sx} ${sy}Q${sx + elbow[0]} ${sy + elbow[1]} ${h[0]} ${h[1]}`);
}

// ── Props ──────────────────────────────────────────────────────────────────
const sparkle = (x, y, s, c = PEACH) => `<path d="M${x} ${y - s}Q${x} ${y} ${x + s} ${y}Q${x} ${y} ${x} ${y + s}Q${x} ${y} ${x - s} ${y}Q${x} ${y} ${x} ${y - s}Z" fill="${c}"/>`;
const confetti = (cx, top) => [
  [-50, 10, RED, 20], [-36, -14, GREEN, -30], [-12, -26, PEACH, 45], [18, -24, RED, -15], [44, -10, GREEN, 30], [56, 16, PEACH, -40], [-58, 40, PEACH, 10], [62, 44, RED, 60],
].map(([dx, dy, c, r]) => `<rect x="${cx + dx - 3}" y="${top + dy - 1.8}" width="7" height="3.6" rx="1.6" fill="${c}" transform="rotate(${r} ${cx + dx} ${top + dy})"/>`).join('');
const drop = (x, y) => `<path d="M${x} ${y - 7}c3 4 5 6.4 5 9a5 5 0 0 1-10 0c0-2.6 2-5 5-9Z" fill="${WHITE}" stroke="${INK}" stroke-width="2"/>`;
const zzz = (x, y) => `<text x="${x}" y="${y}" font-family="Peyda, sans-serif" font-weight="900" font-size="16" fill="${INK}">z</text>` +
  `<text x="${x + 12}" y="${y - 12}" font-family="Peyda, sans-serif" font-weight="900" font-size="12" fill="${INK}" opacity=".7">z</text>` +
  `<text x="${x + 22}" y="${y - 22}" font-family="Peyda, sans-serif" font-weight="900" font-size="9" fill="${INK}" opacity=".45">z</text>`;
const thought = (x, y) => dot(x - 12, y + 18, 2.6, WHITE, `stroke="${INK}" stroke-width="2"`) + dot(x - 6, y + 10, 3.6, WHITE, `stroke="${INK}" stroke-width="2"`) +
  `<circle cx="${x + 8}" cy="${y - 6}" r="13" fill="${WHITE}" stroke="${INK}" stroke-width="2.4"/>` +
  `<text x="${x + 8}" y="${y - 0.5}" text-anchor="middle" font-family="Peyda, sans-serif" font-weight="900" font-size="16" fill="${INK}">?</text>`;
const brows = ([l, r], kind) => {
  const [lx, ly] = l, [rx, ry] = r;
  if (kind === 'up') return line(`M${lx - 6} ${ly - 11}q6-5 12-1`, INK, 3) + line(`M${rx - 6} ${ry - 12}q6-4 12 1`, INK, 3);
  if (kind === 'one') return line(`M${rx - 6} ${ry - 13}q6-5 12 0`, INK, 3);
  return '';
};

// ── Poses ──────────────────────────────────────────────────────────────────
export const EXPRESSIONS = [
  { key: 'neutral', fa: 'معمولی' }, { key: 'happy', fa: 'خوشحال' }, { key: 'oops', fa: 'اوپس!' },
  { key: 'celebrate', fa: 'جشن' }, { key: 'sleepy', fa: 'خواب‌آلود' }, { key: 'thinking', fa: 'در فکر' },
];
export const VIEWS = [
  { key: 'front', fa: 'روبه‌رو' }, { key: 'three-quarter', fa: 'سه‌رخ' }, { key: 'side', fa: 'نیم‌رخ' }, { key: 'back', fa: 'پشت' },
];

const neutralArms = (ch) => arm(ch, 0, [-12, 10], [-16, 26]) + arm(ch, 1, [12, 10], [16, 26]);
const neutralLegs = (ch, g) => leg(ch, 0, [-2, 14], [-3, 30], -1, g) + leg(ch, 1, [2, 14], [3, 30], 1, g);

/** Returns the SVG markup for one character in one pose (expression or view). */
export function draw(ch, pose) {
  const ground = ch.hipY + 34;
  const W = 220, H = 200, ox = 110 - ch.cx, oy = H - 22 - ground; // place on a shared ground line
  let lift = 0, tilt = 0, limbs = '', front = '', face = '', props = '', squeeze = 1, flip = false, faceShift = 0, showBlush = true;
  const fe = ch.eyes, m = ch.mouth;
  const sideFace = (k) => {
    // 3/4 and side: face slides toward the viewer's right and the eyes get closer.
    const c = (fe[0][0] + fe[1][0]) / 2;
    return fe.map(([x, y]) => [c + (x - c) * k + faceShift, y]);
  };

  switch (pose) {
    case 'neutral': case 'front':
      limbs = neutralArms(ch) + neutralLegs(ch, ground);
      face = eyes(ch, 'dot', fe) + mouth('smile', m); break;
    case 'happy':
      limbs = arm(ch, 0, [-12, 10], [-16, 26]) + arm(ch, 1, [18, -4], [20, -26]) + neutralLegs(ch, ground);
      face = eyes(ch, 'arc', fe) + mouth('open', m);
      props = sparkle(ch.shoulders[1][0] + 30, ch.shoulders[1][1] - 40, 7) + sparkle(ch.shoulders[1][0] + 14, ch.shoulders[1][1] - 56, 4.5); break;
    case 'oops':
      // Hands to cheeks when the arms start below the head (host); otherwise a startled hands-up.
      if (ch.bigEyes) front = arm(ch, 0, [-10, -2], () => [ch.blush[0][0] + 2, ch.blush[0][1] + 2]) + arm(ch, 1, [10, -2], () => [ch.blush[1][0] - 2, ch.blush[1][1] + 2]);
      else limbs += arm(ch, 0, [-18, -4], [-16, -30]) + arm(ch, 1, [18, -4], [16, -30]);
      limbs += leg(ch, 0, [4, 14], [2, 30], 1, ground) + leg(ch, 1, [-4, 14], [-2, 30], -1, ground);
      face = eyes(ch, 'wide', fe) + brows(fe, 'up') + mouth('wavy', m);
      props = drop(ch.cx + 40, ch.top + 18); showBlush = false; break;
    case 'celebrate':
      lift = -14;
      limbs = arm(ch, 0, [-10, -16], [-22, -34]) + arm(ch, 1, [10, -16], [22, -34]) +
        leg(ch, 0, [-10, 8], [-4, 20], -1, ground + 40) + leg(ch, 1, [10, 8], [4, 20], 1, ground + 40);
      face = eyes(ch, 'arc', fe) + mouth('open', m); props = confetti(ch.cx, ch.top + 6); break;
    case 'sleepy':
      tilt = -6;
      limbs = arm(ch, 0, [-6, 14], [-8, 28]) + arm(ch, 1, [6, 14], [8, 28]) + neutralLegs(ch, ground);
      face = eyes(ch, 'closed', fe.map(([x, y]) => [x, y + 2])) + mouth('o', m); props = zzz(ch.cx + 46, ch.top + 14); break;
    case 'thinking':
      limbs = arm(ch, 0, [-12, 10], [-16, 26]) + neutralLegs(ch, ground);
      front = arm(ch, 1, [6, 24], () => [m[0] + 10, m[1] + 10]);
      face = eyes(ch, 'dot', fe, [2, -3]) + brows(fe, 'one') + mouth('flat', m); props = thought(ch.cx + 58, ch.top + 4); break;
    case 'three-quarter':
      faceShift = 12;
      limbs = arm(ch, 0, [-8, 12], [-10, 26]) + arm(ch, 1, [14, 10], [18, 26]) + leg(ch, 0, [0, 14], [2, 30], 1, ground) + leg(ch, 1, [4, 14], [6, 30], 1, ground);
      { const e = sideFace(0.72); face = eyes(ch, 'dot', e) + mouth('smile', [m[0] + faceShift, m[1]]); } break;
    case 'side':
      squeeze = 0.62; faceShift = 26; showBlush = false;
      limbs = arm(ch, 1, [10, 14], [6, 28]) + leg(ch, 0, [8, 14], [12, 30], 1, ground) + leg(ch, 1, [-2, 14], [-6, 30], 1, ground);
      { const ex = ch.cx + ch.hw * squeeze - 10; face = eyes(ch, 'dot', [[ex, fe[1][1]], [ex, fe[1][1]]]) + mouth('smile', [ex + 1, m[1]]); } break;
    case 'back':
      flip = true; showBlush = false;
      limbs = neutralArms(ch) + neutralLegs(ch, ground); break;
  }

  const blush = showBlush ? ch.blush.map(([x, y]) => dot(x + (pose === 'three-quarter' ? faceShift : 0), y, 4.6, WHITE, 'opacity=".25"')).join('') : '';
  const bodyT = `translate(${ch.cx} 0) scale(${flip ? -squeeze : squeeze} 1) translate(${-ch.cx} 0)`;
  const shadowRx = lift ? 24 : 34;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">` +
    `<ellipse cx="110" cy="${H - 20}" rx="${shadowRx}" ry="5" fill="#000" opacity=".08"/>` +
    `<g transform="translate(${ox} ${oy + lift}) rotate(${tilt} ${ch.cx} ${ch.bottom})">` +
    `<g transform="${bodyT}">${limbs}${ch.body}${blush}</g>` +
    `${flip ? '' : face}<g transform="${bodyT}">${front}</g>${props}</g></svg>`;
}
