import type { Theme } from '../types';
import { useTheme } from '../hooks/useTheme';

/**
 * The sun/moon switch: the current body in front, the other one peeks out on hover and names the action.
 * `sm` is the nav version: a 44px target around a smaller orb.
 */
export function ThemeToggle({ className, size = 'lg' }: { className?: string; size?: 'sm' | 'lg' }) {
  const { theme, toggle } = useTheme();
  const dark = theme === ('dark' satisfies Theme);
  const label = dark ? 'Switch to daylight' : 'Switch to moonlit';
  return (
    <button type="button" className={['r8-orb', size === 'sm' && 'r8-orb--sm', className].filter(Boolean).join(' ')} onClick={toggle} aria-label={label}>
      <span className={`r8-orb__body r8-orb__alt ${dark ? 'r8-orb--sun' : 'r8-orb--moon'}`} aria-hidden="true" />
      <span className={`r8-orb__body r8-orb__cur ${dark ? 'r8-orb--moon' : 'r8-orb--sun'}`} aria-hidden="true" />
      <span className="r8-orb__tip" aria-hidden="true">{label}</span>
    </button>
  );
}
