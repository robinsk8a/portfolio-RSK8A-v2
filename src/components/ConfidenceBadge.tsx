import { Tag } from './Tag';
import type { Confidence } from '../content/story';

const LABELS: Record<Confidence, { text: string; tone: 'primary' | 'accent' | 'neutral' }> = {
  measured: { text: 'Measured', tone: 'primary' },
  calculated: { text: 'Calculated', tone: 'primary' },
  estimate: { text: 'Estimate', tone: 'accent' },
  self_reported: { text: 'Self-reported', tone: 'neutral' },
};

/** Says how far to trust a number. Always text, never colour alone. */
export function ConfidenceBadge({ confidence }: { confidence: Confidence }) {
  const { text, tone } = LABELS[confidence];
  return <Tag tone={tone}>{text}</Tag>;
}
