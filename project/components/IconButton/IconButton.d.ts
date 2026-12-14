export interface IconButtonProps {
  /** A glyph or element. Default ▶ (play). */
  icon?: React.ReactNode;
  /** Required: the accessible name. */
  label: string;
  variant?: 'gold' | 'navy' | 'light';
  /** Diameter in px (44 and up). */
  size?: number;
  onClick?: () => void;
  style?: React.CSSProperties;
  className?: string;
}
export declare function IconButton(props: IconButtonProps): JSX.Element;
