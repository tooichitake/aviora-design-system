export interface FeatureDetail { label: string; value: string; }
export interface FeatureSplitProps {
  image: string;
  eyebrow?: string;
  title: string;
  price?: string | number;
  unit?: string;
  currency?: string;
  details?: FeatureDetail[];
  cta?: string;
  onCta?: () => void;
  href?: string;
  reverse?: boolean;
  style?: React.CSSProperties;
  className?: string;
}
export declare function FeatureSplit(props: FeatureSplitProps): JSX.Element;
