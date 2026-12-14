export interface ServiceItemProps {
  /** Image URL (assets/icons/*.png) or a node. */
  icon: string | React.ReactNode;
  title: string;
  text?: string;
  /** disc = cream circle, centred · plain = bare icon, start-aligned */
  variant?: 'disc' | 'plain';
  style?: React.CSSProperties;
  className?: string;
}
export declare function ServiceItem(props: ServiceItemProps): JSX.Element;
