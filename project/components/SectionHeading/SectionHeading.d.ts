export interface SectionHeadingProps {
  title: React.ReactNode;
  eyebrow?: string;
  intro?: string;
  /** rule = centred, double gold rule (browsing) · marker = cinnabar bar, start-aligned (editorial, itineraries) */
  variant?: 'rule' | 'marker';
  align?: 'start' | 'center';
  /** On `surface-brand` panels. */
  inverse?: boolean;
  level?: 1 | 2 | 3;
  style?: React.CSSProperties;
  className?: string;
}
export declare function SectionHeading(props: SectionHeadingProps): JSX.Element;
