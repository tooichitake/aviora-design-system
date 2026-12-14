export interface StayCardProps {
  image: string;
  title: string;
  price?: string | number;
  unit?: string;
  currency?: string;
  prefix?: string;
  location?: string;
  meta?: string;
  badge?: string;
  cta?: string;
  /** Makes the whole card a link. */
  href?: string;
  onClick?: () => void;
  style?: React.CSSProperties;
  className?: string;
}
export declare function StayCard(props: StayCardProps): JSX.Element;
