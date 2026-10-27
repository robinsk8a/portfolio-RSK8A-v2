import { useMemo, type ReactNode } from 'react';
import { StarField } from './StarField';
import { fireflies, ridges, treePath } from '../lib/landscape';
import type { SceneTone, Silhouette } from '../types';

export interface SceneProps {
  tone?: SceneTone;
  silhouette?: Silhouette;
  /** Tone of the band that follows; the front silhouette takes that band's first colour so they merge. */
  blend?: 'work' | 'evidence' | 'dawn';
  stars?: number;
  seed?: number;
  maxY?: number;
  fireflies?: boolean;
  mist?: boolean;
  shootingStar?: boolean;
  glow?: boolean;
  as?: 'section' | 'header' | 'footer' | 'div';
  id?: string;
  label?: string;
  className?: string;
  children?: ReactNode;
}

/** A landscape band: ground of one section blends into the sky of the next. */
export function Scene(props: SceneProps) {
  const { tone = 'work', silhouette, blend = 'work', stars = 30, seed = 424242, maxY = 60, as: Root = 'section' } = props;
  const front = `var(--scene-${blend}-0)`;
  const trees = useMemo(() => (silhouette === 'trees' ? { back: treePath(3, 45, 85, 17), front: treePath(7, 55, 115, 13) } : null), [silhouette]);

  return (
    <Root id={props.id} className={['r8-scene', props.className].filter(Boolean).join(' ')} data-tone={tone} aria-label={props.label}>
      {stars > 0 ? <StarField count={stars} seed={seed} maxY={maxY} /> : null}
      {props.fireflies ? fireflies.map(([x, y, warm], i) => <i key={i} className={warm ? 'r8-fly r8-fly--warm' : 'r8-fly'} style={{ left: `${x}%`, top: `${y}%` }} aria-hidden="true" />) : null}
      {props.mist ? <div className="r8-scene__mist" aria-hidden="true" /> : null}
      {props.shootingStar ? <i className="r8-scene__shoot" aria-hidden="true" /> : null}
      {props.glow ? <div className="r8-scene__glow" aria-hidden="true" /> : null}
      {trees ? (
        <svg className="r8-scene__trees" viewBox="0 0 440 160" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d={trees.back} fill="var(--scene-tree)" opacity={0.9} transform="translate(0,-6)" />
          <path d={trees.front} fill={front} />
        </svg>
      ) : null}
      {silhouette === 'hills' || silhouette === 'peaks' ? (
        <svg className="r8-scene__sil" viewBox="0 0 1440 130" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d={ridges[silhouette].back} fill="var(--scene-hill)" opacity={ridges[silhouette].backOpacity} transform={`translate(0,${ridges[silhouette].backShift})`} />
          <path d={ridges[silhouette].front} fill={front} />
        </svg>
      ) : null}
      <div className="r8-scene__body">{props.children}</div>
    </Root>
  );
}
