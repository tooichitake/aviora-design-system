export interface ToastProps {
  tone?: 'info' | 'success' | 'warning' | 'danger';
  title?: string;
  children?: React.ReactNode;
  onClose?: () => void;
  closeLabel?: string;
  style?: React.CSSProperties;
  className?: string;
}
export declare function Toast(props: ToastProps): JSX.Element;
