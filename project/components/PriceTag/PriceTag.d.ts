export interface PriceTagProps {
  amount: string | number;
  unit?: string;
  prefix?: string;
  /** Default $; use ¥ / € / AED as needed. */
  currency?: string;
  underline?: boolean;
  /** On `surface-brand` panels. */
  inverse?: boolean;
  size?: number;
  style?: React.CSSProperties;
  className?: string;
}
export declare function PriceTag(props: PriceTagProps): JSX.Element;
