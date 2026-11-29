import { useEffect, useState } from 'react';
import { useTheme } from '../hooks/useTheme';

/** One layered pine: three tiers narrowing to a tip. x is the trunk, base the ground line. */
function pine(x: number, base: number, h: number, w: number) {
  const t = (k: number) => (base - h * k).toFixed(1);
  const r = (k: number) => (w * k).toFixed(1);
  const side = (s: 1 | -1) => [
    `${(x + s * w * 0.3).toFixed(1)},${t(0.62)}`, `${(x + s * w * 0.14).toFixed(1)},${t(0.62)}`,
    `${(x + s * w * 0.4).toFixed(1)},${t(0.32)}`, `${(x + s * w * 0.18).toFixed(1)},${t(0.32)}`,
    `${(x + s * w * 0.5).toFixed(1)},${t(0.04)}`,
  ];
  void r;
  const right = side(1);
  const left = side(-1).reverse();
  return `M${x},${t(1)} L${right.join(' L')} L${left.join(' L')} Z`;
}

const PINES_BACK: [number, number, number, number][] = [[150, 236, 96, 50], [188, 226, 120, 58], [418, 232, 100, 52], [598, 262, 84, 44], [48, 262, 70, 38]];
const PINES_FRONT: [number, number, number, number][] = [[112, 258, 86, 46], [452, 246, 74, 40], [86, 266, 56, 32], [560, 268, 62, 34]];

/** Warm ember and ash specks that leave the chimney at night. [dx, delay, duration, kind] */
const SPECKS: [number, number, number, 'ember' | 'ash'][] = [
  [-6, 0, 5.2, 'ember'], [10, -1.4, 6.4, 'ash'], [2, -2.6, 4.8, 'ember'], [-12, -3.5, 7, 'ash'],
  [14, -4.4, 5.6, 'ember'], [-2, -5.2, 6.8, 'ash'], [6, -0.8, 5.9, 'ember'],
];

/**
 * The home page as a place: a cabin on a lake. By day the chimney smokes, birds cross the sky and the water glints.
 * At night the fire throws embers and ash, the windows glow, and the lake lights up. Tap the cabin at night to turn
 * the lights off and on (a small easter egg: it is a real button, so keyboard users can find it too).
 * The scene follows the page theme through CSS, so it changes together with the sun and moon dial.
 */
export function HeroCabin({ className }: { className?: string }) {
  const { theme } = useTheme();
  const dark = theme === 'dark';
  const [lit, setLit] = useState(true);
  // Each new night starts with the lights on.
  useEffect(() => { if (dark) setLit(true); }, [dark]);

  const art = (
    <>
      {/* shore */}
      <path className="cabin__land" d="M20 266 C 70 222, 150 212, 280 212 C 400 212, 470 226, 520 266 Z" />
      {PINES_BACK.map(([x, b, h, w], i) => <path key={i} className="cabin__pine cabin__pine--far" d={pine(x, b, h, w)} />)}
      {/* cabin */}
      <g className="cabin__house">
        <rect className="cabin__stone" x="314" y="96" width="20" height="44" />
        <rect className="cabin__stone-cap" x="311" y="92" width="26" height="7" rx="1.5" />
        <rect className="cabin__wall" x="214" y="148" width="132" height="66" />
        <path className="cabin__planks" d="M214 163 H346 M214 178 H346 M214 193 H346 M214 208 H346" />
        <path className="cabin__roof" d="M200 154 L280 94 L360 154 Z" />
        <path className="cabin__eave" d="M200 154 L280 94 L360 154" />
        <rect className="cabin__door" x="268" y="174" width="24" height="40" rx="2" />
        <circle className="cabin__knob" cx="287" cy="195" r="1.6" />
        <rect className="cabin__sill" x="223" y="188" width="36" height="4" />
        <rect className="cabin__sill" x="301" y="188" width="36" height="4" />
        <rect className="cabin__glass" x="227" y="165" width="30" height="23" />
        <rect className="cabin__glass" x="303" y="165" width="30" height="23" />
        <g className="cabin__light cabin__night">
          <g className="cabin__flicker">
            <rect className="cabin__glow-win" x="227" y="165" width="30" height="23" />
            <rect className="cabin__glow-win" x="303" y="165" width="30" height="23" />
            <path className="cabin__mullion" d="M242 165 V188 M227 176.5 H257 M318 165 V188 M303 176.5 H333" />
          </g>
        </g>
        <path className="cabin__mullion cabin__mullion--day" d="M242 165 V188 M227 176.5 H257 M318 165 V188 M303 176.5 H333" />
        <rect className="cabin__step" x="262" y="214" width="36" height="5" />
      </g>
      {/* dock, lantern and boat */}
      <g className="cabin__dock">
        <rect x="446" y="260" width="118" height="6" rx="1" />
        <rect x="454" y="266" width="4" height="16" /><rect x="500" y="266" width="4" height="16" /><rect x="550" y="266" width="4" height="16" />
        <rect className="cabin__lamp-post" x="556" y="236" width="3" height="26" />
        <rect className="cabin__lamp" x="552" y="228" width="11" height="10" rx="2" />
        <circle className="cabin__lamp-glow cabin__light cabin__night" cx="557.5" cy="233" r="16" />
      </g>
      {PINES_FRONT.map(([x, b, h, w], i) => <path key={i} className="cabin__pine" d={pine(x, b, h, w)} />)}
    </>
  );

  return (
    <div className={['cabin', className].filter(Boolean).join(' ')} data-lit={dark ? lit : false}>
      <svg className="cabin__svg" viewBox="0 0 640 440" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="cabin-lake" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style={{ stopColor: 'var(--c-lake-0)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--c-lake-1)' }} />
          </linearGradient>
          <radialGradient id="cabin-fade" cx="50%" cy="46%" r="54%">
            <stop offset="55%" stopColor="#fff" />
            <stop offset="100%" stopColor="#000" />
          </radialGradient>
          <mask id="cabin-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="640" height="440">
            <rect width="640" height="440" fill="url(#cabin-fade)" />
          </mask>
          <radialGradient id="cabin-lakeglow">
            <stop offset="0%" style={{ stopColor: 'var(--c-glow)', stopOpacity: 0.85 }} />
            <stop offset="100%" style={{ stopColor: 'var(--c-glow)', stopOpacity: 0 }} />
          </radialGradient>
          <radialGradient id="cabin-warm">
            <stop offset="0%" stopColor="#ffb55c" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#ff8a3d" stopOpacity="0" />
          </radialGradient>
          <clipPath id="cabin-water"><path d="M0 262 C 120 252, 240 266, 330 260 S 520 254, 640 266 V440 H0 Z" /></clipPath>
          <filter id="cabin-blur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1.6" /></filter>
          <g id="cabin-art">{art}</g>
        </defs>

        <g mask="url(#cabin-mask)">
          <path className="cabin__hill" d="M0 200 C 70 150, 150 156, 240 182 S 390 156, 470 176 S 590 154, 640 182 V270 H0 Z" />
          <path className="cabin__hill cabin__hill--near" d="M120 232 C 220 186, 330 190, 440 224 V270 H120 Z" />

          {/* lake */}
          <path className="cabin__lake" d="M0 262 C 120 252, 240 266, 330 260 S 520 254, 640 266 V440 H0 Z" fill="url(#cabin-lake)" />
          <g clipPath="url(#cabin-water)">
            <ellipse className="cabin__night cabin__lakeglow" cx="320" cy="320" rx="300" ry="64" fill="url(#cabin-lakeglow)" />
            <ellipse className="cabin__night cabin__light cabin__spill" cx="290" cy="300" rx="90" ry="46" fill="url(#cabin-warm)" />
            <g className="cabin__refl"><use href="#cabin-art" transform="translate(0 528) scale(1 -1)" filter="url(#cabin-blur)" /></g>
            {/* day glints and night shimmer on the surface */}
            <g className="cabin__glints">
              {[[120, 300, 38], [210, 332, 52], [400, 310, 44], [470, 346, 60], [330, 372, 40], [560, 322, 34], [90, 360, 46]].map(([x, y, w], i) => (
                <path key={i} d={`M${x} ${y} h${w}`} style={{ animationDelay: `${-i * 0.9}s` }} />
              ))}
            </g>
          </g>

          <use href="#cabin-art" />
          <ellipse className="cabin__night cabin__light cabin__halo" cx="280" cy="188" rx="130" ry="70" fill="url(#cabin-warm)" />

          {/* chimney smoke by day, embers and ash at night */}
          <g className="cabin__smoke cabin__day" transform="translate(324 92)">
            {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx="0" cy="0" r="7" style={{ animationDelay: `${-i * 2.2}s` }} />)}
          </g>
          <g className="cabin__specks cabin__night" transform="translate(324 90)">
            <circle className="cabin__chimney-glow" cx="0" cy="2" r="14" fill="url(#cabin-warm)" />
            {SPECKS.map(([dx, delay, dur, kind], i) => (
              <circle key={i} className={`cabin__speck cabin__speck--${kind}`} cx={dx} cy="0" r={kind === 'ember' ? 1.7 : 1.3}
                style={{ animationDelay: `${delay}s`, animationDuration: `${dur}s` }} />
            ))}
          </g>

          {/* birds by day */}
          <g className="cabin__birds cabin__day">
            <path className="cabin__bird" d="M0 0 q5 -6 10 0 q5 -6 10 0" style={{ animationDelay: '-6s' }} />
            <path className="cabin__bird cabin__bird--b" d="M0 0 q4 -5 8 0 q4 -5 8 0" style={{ animationDelay: '-9s' }} />
          </g>
        </g>
      </svg>
      <button
        type="button"
        className="cabin__btn"
        disabled={!dark}
        tabIndex={dark ? 0 : -1}
        aria-pressed={dark ? lit : undefined}
        aria-label={dark ? (lit ? 'Turn the cabin lights off' : 'Turn the cabin lights on') : 'Cabin by the lake'}
        onClick={() => setLit((v) => !v)}
      />
    </div>
  );
}
