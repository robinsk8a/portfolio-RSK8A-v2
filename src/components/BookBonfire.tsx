import { pine } from '../lib/pine';

const PINES: [number, number, number, number][] = [[64, 238, 104, 50], [112, 244, 82, 42], [538, 236, 112, 54], [588, 244, 86, 44], [492, 234, 70, 36]];

/** Sparks that rise from the fire at night. [dx, delay, duration] */
const SPARKS: [number, number, number][] = [[-14, 0, 3.6], [8, -0.9, 4.4], [-4, -1.7, 3.9], [18, -2.5, 5], [-20, -3.1, 4.2], [4, -3.8, 4.8]];

/** Seeds and petals the wind carries across the book by day. [y, delay] */
const SEEDS: [number, number][] = [[300, 0], [330, 0.5], [286, 1.1], [352, 1.6]];

/** The open book (with its page turn) is parked until its drawing is finished; flip this to bring it back by day. */
const SHOW_OPEN_BOOK = false;

// The open book: the pages rise from the spine in a soft wave, and the stack shows its thickness at the front.
const SPINE = 214;
/** Rows of wavy "handwriting" on one page, arching slightly and dipping toward the spine. [length] per row, 0 = gap. */
const rows = (side: 'left' | 'right', lens: number[]) => lens.map((len, i) => {
  if (!len) return '';
  const b = 334 + i * 6;
  const x0 = 108, x1 = x0 + len;
  const m = (x0 + x1) / 2;
  const f = (x: number) => (side === 'left' ? x : 2 * SPINE - x);
  return `M${f(x0)} ${b} Q${f(m)} ${b - 4} ${f(x1)} ${b + 4}`;
}).join(' ');

const LEFT_TEXT = rows('left', [92, 94, 70, 94, 0, 88, 40]);
const RIGHT_TEXT = rows('right', [92, 80, 94, 62, 0, 94, 56]);
const NEXT_TEXT = rows('right', [94, 70, 90, 94, 0, 58, 84]);
/** One page: outer corner at the left, wave across the top, down to the spine. Mirrored for the right page. */
const PAGE_L = 'M214 338 C 204 312, 164 296, 138 304 C 122 309, 108 316, 98 322 L 96 366 Q 160 386 214 374 Z';
const PAGE_R = 'M214 338 C 224 312, 264 296, 290 304 C 306 309, 320 316, 330 322 L 332 366 Q 268 386 214 374 Z';

/**
 * The story as a camp. At night a fire burns and the book lies closed beside it. By day the fire has only just gone
 * out (charred logs, a thread of smoke, a few live embers) and the book lies open; every so often a gust of wind
 * lifts a page and turns it. The scene follows the page theme through CSS, so it changes with the sun and moon dial.
 */
export function BookBonfire({ className }: { className?: string }) {
  return (
    <div className={['camp', className].filter(Boolean).join(' ')}>
      <svg className="camp__svg" viewBox="0 0 640 470" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="camp-ground" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style={{ stopColor: 'var(--k-ground-0)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--k-ground-1)' }} />
          </linearGradient>
          {/* Two soft fades, sideways and down, so the scene dissolves into the sky instead of ending in a box. */}
          <linearGradient id="camp-fade-x" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#000" />
            <stop offset="22%" stopColor="#fff" />
            <stop offset="78%" stopColor="#fff" />
            <stop offset="100%" stopColor="#000" />
          </linearGradient>
          <linearGradient id="camp-fade-y" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#000" />
            <stop offset="8%" stopColor="#fff" />
            <stop offset="86%" stopColor="#fff" />
            <stop offset="100%" stopColor="#000" />
          </linearGradient>
          <mask id="camp-mask-x" maskUnits="userSpaceOnUse" x="0" y="0" width="640" height="470"><rect width="640" height="470" fill="url(#camp-fade-x)" /></mask>
          <mask id="camp-mask-y" maskUnits="userSpaceOnUse" x="0" y="0" width="640" height="470"><rect width="640" height="470" fill="url(#camp-fade-y)" /></mask>
          <radialGradient id="camp-warm">
            <stop offset="0%" stopColor="#ffb55c" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#ff8a3d" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#ff8a3d" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="camp-gutter" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000" stopOpacity="0.22" />
          </linearGradient>
        </defs>

        <g mask="url(#camp-mask-x)"><g mask="url(#camp-mask-y)">
          <path className="camp__hill" d="M0 214 C 100 176, 200 192, 300 202 S 520 182, 640 208 V270 H0 Z" />
          {PINES.map(([x, b, h, w], i) => <path key={i} className="camp__pine" d={pine(x, b, h, w)} />)}
          <path className="camp__ground" d="M0 252 C 120 238, 240 246, 340 242 S 560 238, 640 252 V470 H0 Z" fill="url(#camp-ground)" />

          {/* night: warm light on the ground and the air around the fire */}
          <ellipse className="camp__night" cx="430" cy="290" rx="230" ry="70" fill="url(#camp-warm)" />

          {/* the log to sit on, with a mug, and a stump with a lantern */}
          <g className="camp__seat" transform="translate(26 0)">
            <rect className="camp__log" x="30" y="240" width="150" height="24" rx="10" />
            <ellipse className="camp__cut" cx="178" cy="252" rx="7" ry="12" />
            <ellipse className="camp__ring" cx="178" cy="252" rx="3.5" ry="6.5" />
            <rect className="camp__mug" x="74" y="229" width="12" height="12" rx="2" />
            <path className="camp__mug-handle" d="M86 232 q6 1 0 7" />
          </g>
          <g className="camp__stump" transform="translate(-48 0)">
            <rect className="camp__log" x="560" y="266" width="34" height="24" rx="3" />
            <ellipse className="camp__cut" cx="577" cy="266" rx="17" ry="5.5" />
            <ellipse className="camp__ring" cx="577" cy="266" rx="8" ry="2.6" />
            <rect className="camp__lamp" x="570" y="248" width="13" height="16" rx="2" />
            <circle className="camp__night camp__lamp-glow" cx="576.5" cy="256" r="18" fill="url(#camp-warm)" />
          </g>

          {/* the fire pit */}
          <g className="camp__pit">
            {[[372, 276], [388, 285], [412, 291], [440, 293], [468, 289], [487, 281], [492, 271], [478, 262], [452, 258], [420, 257], [392, 261], [376, 267]].map(([x, y], i) => (
              <ellipse key={i} className="camp__stone" cx={x} cy={y} rx={9 + (i % 3)} ry={5.5} />
            ))}
            <ellipse className="camp__ash-bed" cx="430" cy="275" rx="52" ry="14" />
            <ellipse className="camp__ash" cx="430" cy="278" rx="30" ry="7" />
            <rect className="camp__fire-log" x="388" y="262" width="84" height="13" rx="6" transform="rotate(-14 430 270)" />
            <rect className="camp__fire-log" x="388" y="262" width="84" height="13" rx="6" transform="rotate(14 430 270)" />
            <rect className="camp__fire-log camp__fire-log--back" x="404" y="252" width="62" height="11" rx="5" transform="rotate(-4 430 258)" />
          </g>

          {/* night: the fire */}
          <g className="camp__night camp__fire" transform="translate(430 266)">
            <ellipse className="camp__fire-glow" cx="0" cy="-16" rx="62" ry="46" fill="url(#camp-warm)" />
            <path className="camp__flame camp__flame--a" d="M-30 0 C -40 -14 -34 -36 -18 -52 C -16 -38 -8 -34 -10 -22 C -2 -36 -4 -50 4 -62 C 6 -44 24 -34 28 -14 C 30 -6 26 -2 20 0 Z" />
            <path className="camp__flame camp__flame--b" d="M-16 0 C -24 -12 -18 -30 -6 -42 C -4 -30 2 -26 0 -16 C 8 -28 10 -40 16 -48 C 18 -32 28 -22 22 -8 C 20 -3 16 -1 12 0 Z" />
            <path className="camp__flame camp__flame--c" d="M-9 0 C -14 -8 -10 -18 -3 -26 C 0 -18 6 -16 8 -8 C 9 -4 6 -1 3 0 Z" />
            {SPARKS.map(([dx, delay, dur], i) => (
              <circle key={i} className="camp__spark" cx={dx} cy="-40" r={1.6} style={{ animationDelay: `${delay}s`, animationDuration: `${dur}s` }} />
            ))}
          </g>

          {/* day: the fire has just gone out */}
          <g className="camp__day camp__out" transform="translate(430 268)">
            <circle className="camp__live" cx="-18" cy="2" r="2.2" />
            <circle className="camp__live camp__live--b" cx="12" cy="4" r="1.8" />
            <circle className="camp__live camp__live--c" cx="30" cy="-1" r="1.5" />
            <g className="camp__smoke">
              {[0, 1, 2, 3].map((i) => <circle key={i} cx="0" cy="-4" r="5" style={{ animationDelay: `${-i * 3.2}s` }} />)}
            </g>
          </g>

          {/* day: tufts and flowers */}
          <g className="camp__day camp__tufts">
            {[[60, 300], [286, 268], [356, 330], [520, 312], [596, 322], [150, 280], [470, 342]].map(([x, y], i) => (
              <path key={i} d={`M${x} ${y} q-3 -9 -6 -12 M${x} ${y} q1 -11 0 -15 M${x} ${y} q3 -8 7 -11`} />
            ))}
            {[[104, 330], [376, 352], [540, 336]].map(([x, y], i) => <circle key={i} className="camp__flower" cx={x} cy={y} r="2.4" />)}
          </g>

          {/* the book, resting on the grass in front of the fire (slightly turned, like it was just put down) */}
          <g className="camp__book" transform="translate(214 376) rotate(-3) scale(1.15) translate(-214 -376)">
            <ellipse className="camp__book-shadow" cx="216" cy="396" rx="124" ry="9" />

            {/* closed, day and night: a thick, rounded hardback seen from a corner, about half the size of the open book */}
            <g className="camp__closed" transform="translate(-8 4)">
              <path className="camp__cover camp__stroke" d="M150 394 L150 374 Q150 367 158 367 L262 367 Q270 367 270 374 L270 394 Z" />
              <path className="camp__hatch" d="M158 372 H262 M156 378 V392 M170 378 V392 M184 378 V392 M198 378 V392 M212 378 V392 M226 378 V392 M240 378 V392 M254 378 V392 M264 378 V392" />
              <path className="camp__cover camp__cover--top camp__stroke" d="M152 368 Q150 366 156 363 L192 341 Q196 339 202 339 L302 339 Q308 339 304 343 L270 367 Q268 368 262 368 Z" />
              <path className="camp__gilt" d="M178 360 L204 344 L292 344 L266 360 Z" />
              <ellipse className="camp__gilt-fill" cx="236" cy="352" rx="14" ry="6" />
              <path className="camp__gilt" d="M229 352 h14 M236 348 v8" />
              <path className="camp__pages camp__stroke" d="M270 394 L270 369 L304 345 L304 372 Q302 376 296 378 Z" />
              <path className="camp__page-lines" d="M270 378 L304 354 M270 386 L300 365" />
              <path className="camp__cover-edge camp__stroke" d="M270 367 L304 343 L306 347 L272 371 Z" />
              <path className="camp__ribbon" d="M288 378 q8 4 5 16" />
              <path className="camp__sheen camp__night" d="M152 368 L192 341 L304 339 L270 394 L150 394 Z" fill="url(#camp-warm)" />
            </g>

            {/* open by day: pages bowed up from the spine, the page stack and the cover underneath */}
            {SHOW_OPEN_BOOK ? (
            <g className="camp__day camp__open">
              <path className="camp__cover camp__stroke" d="M74 392 L90 352 L214 364 L338 352 L354 392 Q214 412 74 392 Z" />
              <path className="camp__hatch" d="M80 388 L92 358 M92 391 L102 362 M344 388 L336 358 M332 391 L326 362" />
              <path className="camp__cover camp__stroke" d="M190 402 Q214 386 238 402 L234 412 Q214 404 194 412 Z" />
              <path className="camp__pages camp__stroke" d="M96 366 Q160 386 214 374 Q268 386 332 366 L334 378 Q268 398 214 386 Q160 398 94 378 Z" />
              <path className="camp__page-lines" d="M100 371 Q160 391 214 379 Q268 391 328 371 M98 375 Q160 395 214 383 Q268 395 330 375" />
              <path className={'camp__page camp__stroke'} d={PAGE_L} />
              <path className={'camp__page camp__stroke'} d={PAGE_R} />
              <path className="camp__text" d={LEFT_TEXT} />
              <path className="camp__text" d={NEXT_TEXT} />
              <path d="M214 338 L214 374" className="camp__fold" />
              <path className="camp__gutter" d="M214 338 Q 244 330 262 336 L 262 372 Q 240 380 214 374 Z" fill="url(#camp-gutter)" />

              {/* the page the wind turns: it stands on the right, lifts at the corner, folds over the spine */}
              <g className="camp__flip">
                <path className="camp__page camp__page--turn camp__stroke" d={PAGE_R} />
                <path className="camp__text" d={RIGHT_TEXT} />
                <path className="camp__curl" d="M214 338 C 224 312, 264 296, 290 304 C 306 309, 320 316, 330 322 L 332 366 Q 268 386 214 374 Z" fill="url(#camp-gutter)" />
              </g>

              {/* the gust itself, and what it carries */}
              <g className="camp__wind">
                <path d="M420 292 q-40 -8 -80 0 t-80 0 t-60 0" />
                <path d="M450 322 q-50 -8 -100 0 t-80 0" />
                <path d="M410 352 q-36 -6 -72 0 t-60 0" />
                {SEEDS.map(([y, delay], i) => <circle key={i} className="camp__seed" cx="440" cy={y} r="1.8" style={{ animationDelay: `${delay}s` }} />)}
              </g>
            </g>
            ) : null}

            {/* grass in front, so the book sits in it rather than on it */}
            <g className="camp__blades">
              {[[96, 396], [118, 400], [150, 404], [188, 408], [244, 408], [284, 404], [318, 400], [344, 396], [60, 392], [366, 394]].map(([x, y], i) => (
                <path key={i} d={`M${x} ${y} q-4 -10 -8 -14 M${x} ${y} q1 -13 0 -18 M${x} ${y} q4 -9 9 -13`} />
              ))}
            </g>
          </g>
        </g></g>
      </svg>
    </div>
  );
}
