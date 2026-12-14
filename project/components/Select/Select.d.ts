export interface SelectOption { value: string; label: string; }
export interface SelectProps {
  label?: string;
  placeholder?: string;
  options?: Array<string | SelectOption>;
  value?: string;
  onChange?: (value: string) => void;
  dense?: boolean;
  id?: string;
  name?: string;
  required?: boolean;
  style?: React.CSSProperties;
  className?: string;
}
export declare function Select(props: SelectProps): JSX.Element;
