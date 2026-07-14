import type { CSSProperties } from 'react';
import { iconSet } from './icon-set';

/**
 * Thin wrapper over lucide-react. Data references icons by kebab-case name
 * (`house`, `share-2`, …); `iconSet` maps those to the specific named lucide
 * components actually used by this app. Looking up a *static* registry (as
 * opposed to indexing lucide's full `icons` export with a variable key) lets
 * Rollup tree-shake the ~1400 icons we never render — see icon-set.ts.
 */
export function Icon({
  name,
  size = 18,
  color,
  style,
  strokeWidth = 2,
}: {
  name: string;
  size?: number | string;
  color?: string;
  style?: CSSProperties;
  strokeWidth?: number;
}) {
  const Cmp = iconSet[name];
  if (!Cmp) return null;
  return <Cmp size={size} color={color} strokeWidth={strokeWidth} style={style} />;
}
