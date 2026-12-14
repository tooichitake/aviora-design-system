export interface BentoItem {
  /** l = 2×2 · w = 2×1 · t = 1×2 · s = 1×1 */
  size?: 'l' | 'w' | 't' | 's';
  image?: string;
  eyebrow?: string;
  title: string;
  meta?: string;
  href?: string;
}
export interface BentoGridProps {
  items: BentoItem[];
  style?: React.CSSProperties;
  className?: string;
}
export declare function BentoGrid(props: BentoGridProps): JSX.Element;
