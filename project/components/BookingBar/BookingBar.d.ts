export interface BookingBarProps {
  /** Field names; each renders a labelled select. */
  fields?: string[];
  options?: Record<string, string[]>;
  cta?: string;
  onSearch?: (values: Record<string, string>) => void;
  /** Adds padding and the panel shadow, for overlapping a hero photo. */
  floating?: boolean;
  style?: React.CSSProperties;
  className?: string;
}
export declare function BookingBar(props: BookingBarProps): JSX.Element;
