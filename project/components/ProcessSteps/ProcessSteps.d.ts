export interface ProcessStep { title: string; text?: string; meta?: string; }
export interface ProcessStepsProps {
  steps: ProcessStep[];
  /** row = across the page · column = stacked */
  variant?: 'row' | 'column';
  style?: React.CSSProperties;
  className?: string;
}
export declare function ProcessSteps(props: ProcessStepsProps): JSX.Element;
