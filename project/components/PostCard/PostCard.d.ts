export interface PostCardProps {
  image: string;
  title: string;
  eyebrow?: string;
  date?: string;
  author?: string;
  comments?: number;
  href?: string;
  style?: React.CSSProperties;
  className?: string;
}
export declare function PostCard(props: PostCardProps): JSX.Element;
