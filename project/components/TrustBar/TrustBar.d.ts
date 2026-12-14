export interface TrustItem { label: string; detail?: string; /** Supplied logo file; never drawn. */ logo?: string; }
export interface TrustBarProps {
  title?: string;
  items: TrustItem[];
  rating?: { score: string; label: string };
  variant?: 'plain' | 'tinted';
  style?: React.CSSProperties;
  className?: string;
}
export declare function TrustBar(props: TrustBarProps): JSX.Element;
