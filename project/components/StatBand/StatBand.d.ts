export interface StatItem { value: string; label: string; }
export interface StatBandProps {
  stats: StatItem[];
  /** navy = brand panel · gold (or paper) = tinted band with gold numerals */
  tone?: 'navy' | 'gold' | 'paper';
  style?: React.CSSProperties;
  className?: string;
}
export declare function StatBand(props: StatBandProps): JSX.Element;
