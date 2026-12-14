export interface BadgeProps {
  tone?: 'gold' | 'cream' | 'navy' | 'signal' | 'outline' | 'light';
  children?: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}
export declare function Badge(props: BadgeProps): JSX.Element;
