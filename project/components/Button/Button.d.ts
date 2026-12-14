export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary = navy on Paper, gold on Night · secondary/outline = bordered · accent = gold fill · ghost = on photos · link = text with arrow */
  variant?: 'primary' | 'secondary' | 'outline' | 'accent' | 'ghost' | 'link';
  size?: 'sm' | 'md' | 'lg';
  arrow?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  /** Use on `surface-brand` panels so secondary and link buttons read in light ink. */
  onBrand?: boolean;
  /** Renders an <a> instead of a <button>. */
  href?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}
export declare function Button(props: ButtonProps): JSX.Element;
