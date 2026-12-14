export interface DialogProps {
  open?: boolean;
  title?: string;
  eyebrow?: string;
  children?: React.ReactNode;
  actions?: React.ReactNode;
  /** Also bound to Escape and the scrim. */
  onClose?: () => void;
  width?: number;
  closeLabel?: string;
  style?: React.CSSProperties;
  className?: string;
}
export declare function Dialog(props: DialogProps): JSX.Element | null;
