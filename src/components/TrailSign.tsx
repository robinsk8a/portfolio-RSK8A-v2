/**
 * The 404 illustration: a trail signpost at night. Three boards point to real pages; the fourth hangs
 * loose and blank, which is where the visitor tried to go. Decorative: the same destinations are links
 * right below it, so it is hidden from assistive tech. Colors come from the clay card stock and the
 * firefly token, so it follows Moonlit and Daylight. Motion (the loose board, the fireflies) stops
 * under prefers-reduced-motion.
 */
export function TrailSign({ className }: { className?: string }) {
  return (
    <svg className={['trail-sign', className].filter(Boolean).join(' ')} viewBox="0 0 320 270" aria-hidden="true" focusable="false">
      <ellipse className="trail-sign__ground" cx="160" cy="246" rx="128" ry="14" />
      <rect className="trail-sign__post" x="151" y="34" width="18" height="214" rx="4" />
      <path className="trail-sign__post" d="M148 38 L160 26 L172 38 Z" />

      <g>
        <path className="trail-sign__board" d="M169 56 H264 L282 72 L264 88 H169 Z" />
        <path className="trail-sign__grain" d="M178 66 H240 M186 79 H252" />
        <text className="trail-sign__text" x="221" y="76.5" textAnchor="middle">WORK</text>
      </g>
      <g>
        <path className="trail-sign__board" d="M151 100 H60 L42 116 L60 132 H151 Z" />
        <path className="trail-sign__grain" d="M70 110 H134 M64 123 H120" />
        <text className="trail-sign__text" x="100" y="120.5" textAnchor="middle">STORY</text>
      </g>
      <g>
        <path className="trail-sign__board" d="M169 144 H276 L294 160 L276 176 H169 Z" />
        <path className="trail-sign__grain" d="M180 154 H254 M190 167 H262" />
        <text className="trail-sign__text" x="227" y="164.5" textAnchor="middle">CONTACT</text>
      </g>

      {/* The loose board: one nail left, swinging a little. Blank, because nothing lives there. */}
      <g className="trail-sign__hang">
        <path className="trail-sign__board trail-sign__board--loose" d="M151 186 H82 L64 201 L82 216 H151 Z" />
        <path className="trail-sign__grain" d="M92 195 H140 M100 207 H132" />
        <circle className="trail-sign__hole" cx="88" cy="201" r="2.2" />
      </g>
      <circle className="trail-sign__nail" cx="146" cy="191" r="2.6" />

      <path className="trail-sign__grass" d="M108 248 q4 -18 8 0 q3 -12 6 0 Z M196 248 q5 -20 9 0 q3 -13 7 0 Z M226 249 q3 -11 6 0 Z M84 249 q3 -10 6 0 Z" />

      <circle className="trail-sign__fly" cx="58" cy="70" r="3" />
      <circle className="trail-sign__fly trail-sign__fly--2" cx="268" cy="118" r="2.6" />
      <circle className="trail-sign__fly trail-sign__fly--3" cx="40" cy="186" r="2.4" />
      <circle className="trail-sign__fly trail-sign__fly--4" cx="282" cy="214" r="2.8" />
    </svg>
  );
}
