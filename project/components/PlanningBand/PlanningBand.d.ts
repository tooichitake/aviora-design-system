export interface PlanningBandProps {
  eyebrow?: string;
  title?: string;
  text?: string;
  cta?: string;
  onCta?: () => void;
  href?: string;
  secondary?: string;
  onSecondary?: () => void;
  phone?: string;
  phoneLabel?: string;
  /** Optional photo behind a navy wash. */
  image?: string;
  style?: React.CSSProperties;
  className?: string;
}
export declare function PlanningBand(props: PlanningBandProps): JSX.Element;
