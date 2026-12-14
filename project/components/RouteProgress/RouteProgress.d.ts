export interface RouteProgressProps {
  stops: string[];
  /** Index of the current stop. */
  current?: number;
  onSelect?: (index: number) => void;
  style?: React.CSSProperties;
  className?: string;
}
export declare function RouteProgress(props: RouteProgressProps): JSX.Element;
