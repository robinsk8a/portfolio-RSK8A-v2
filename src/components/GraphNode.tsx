import type { MouseEventHandler } from 'react';
import type { NodeState } from '../types';

export interface GraphNodeProps {
  label: string;
  kind?: string;
  state?: NodeState;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  className?: string;
}

/** A raised pill node of the constellation. `active` is the pressed, selected one; `related` gets the orange ring. */
export function GraphNode({ label, kind, state = 'default', onClick, className }: GraphNodeProps) {
  return (
    <button type="button" className={['r8-node', className].filter(Boolean).join(' ')} data-state={state} aria-pressed={state === 'active'} onClick={onClick}>
      {kind ? <span className="r8-node__kind">{kind}</span> : null}
      <span>{label}</span>
    </button>
  );
}
