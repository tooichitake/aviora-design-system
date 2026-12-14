export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'style'> {
  label?: string;
  hint?: string;
  /** Shown in `danger` under the field; sets aria-invalid. */
  error?: string;
  /** box = bordered field · underline = bottom line only (newsletter rows). */
  variant?: 'box' | 'underline';
  multiline?: boolean;
  rows?: number;
  style?: React.CSSProperties;
  className?: string;
}
export declare function Input(props: InputProps): JSX.Element;
