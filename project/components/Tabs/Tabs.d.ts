export interface TabsProps {
  tabs: string[];
  value?: string;
  onChange?: (tab: string) => void;
  style?: React.CSSProperties;
  className?: string;
}
export declare function Tabs(props: TabsProps): JSX.Element;
