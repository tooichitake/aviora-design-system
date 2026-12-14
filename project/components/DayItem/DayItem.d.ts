export interface DayItemProps {
  day: string | number;
  date?: string;
  weekday?: string;
  title: string;
  children?: React.ReactNode;
  overnight?: string;
  transport?: string;
  /** First/last trims the timeline. */
  first?: boolean;
  last?: boolean;
  /** Translate the labels, e.g. {day:'第', overnight:'住宿', transport:'交通'}. */
  labels?: { day?: string; overnight?: string; transport?: string };
  style?: React.CSSProperties;
  className?: string;
}
export declare function DayItem(props: DayItemProps): JSX.Element;
