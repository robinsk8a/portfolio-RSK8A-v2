import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useTheme } from '../hooks/useTheme';

/** Everything is drawn in a 1000 x 1000 box; the dial is placed so its centre sits near a corner of the hero. */
const C = 500;
const R = 470;
/** Where the visible body sits, in degrees clockwise from the +x axis: lower-left of the centre, so it stays on screen. */
const SLOT = 135;
const SUN_R = 72;
const MOON_R = 58;
/** Moonlit is the resting state: the moon holds the visible slot at 0 turns, the sun waits on the far side. */
const SPIN_MS = 1100;
/** The theme flips while the dial is mid-turn, so the sky changes as the new body rises. */
const SWAP_MS = 460;

const at = (deg: number, r = R) => [C + r * Math.cos((deg * Math.PI) / 180), C + r * Math.sin((deg * Math.PI) / 180)] as const;

/** A pair of slashes across the ring: the "these two halves are equal" mark from the sketch. */
function Tick({ deg }: { deg: number }) {
  const [x, y] = at(deg);
  return <path className="dial__tick" d="M-22,-9 H22 M-22,9 H22" transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${deg + 28})`} />;
}

/**
 * A big ring tucked into the corner of the hero with the moon and the sun on opposite sides of it. Only one is ever
 * in view; the other waits off-screen, which is the hint that there is a second side. Clicking the visible body turns
 * the ring half a turn and switches the theme to match. The nav toggle still works: the ring follows any theme change.
 */
export function SunMoonDial({ className }: { className?: string }) {
  const { theme, toggle } = useTheme();
  const dark = theme === 'dark';
  // Counts half turns, so the ring always keeps spinning the same way. Odd = Daylight.
  const [turns, setTurns] = useState(dark ? 0 : 1);
  const seen = useRef(theme);
  const own = useRef(false);
  const busy = useRef(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    if (seen.current === theme) return;
    seen.current = theme;
    if (own.current) { own.current = false; return; }
    setTurns((t) => t + 1); // changed from elsewhere (the nav): follow it
  }, [theme]);

  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  const spin = () => {
    if (busy.current) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    busy.current = true;
    own.current = true;
    setTurns((t) => t + 1);
    timers.current.push(
      window.setTimeout(toggle, still ? 0 : SWAP_MS),
      window.setTimeout(() => { busy.current = false; }, still ? 0 : SPIN_MS),
    );
  };

  const [mx, my] = at(SLOT);
  const [sx, sy] = [mx, my];
  const [ux, uy] = at(SLOT + 180); // the body on the far side
  const label = dark ? 'Switch to daylight' : 'Switch to moonlit';

  return (
    <div className={['dial', className].filter(Boolean).join(' ')} style={{ '--turn': turns } as CSSProperties}>
      <svg className="dial__svg" viewBox="0 0 1000 1000" aria-hidden="true" focusable="false">
        <g className="dial__rot">
          <circle className="dial__ring" cx={C} cy={C} r={R} />
          <Tick deg={SLOT - 32} />
          <Tick deg={SLOT + 32} />
          <Tick deg={SLOT + 148} />
          <Tick deg={SLOT + 212} />
          <g className="dial__moon">
            <circle cx={mx} cy={my} r={MOON_R} />
            <circle className="dial__crater" cx={mx - 18} cy={my - 13} r={11} />
            <circle className="dial__crater" cx={mx + 15} cy={my + 18} r={7} />
            <circle className="dial__crater" cx={mx + 20} cy={my - 20} r={5} />
          </g>
          <circle className="dial__sun" cx={ux} cy={uy} r={SUN_R} />
        </g>
      </svg>
      <button
        type="button"
        className="dial__btn"
        style={{ left: `${sx / 10}%`, top: `${sy / 10}%` }}
        onClick={spin}
        aria-label={label}
      >
        <span className="dial__tip" aria-hidden="true">{label}</span>
      </button>
    </div>
  );
}
