export interface TestimonialProps {
  quote: string;
  name: string;
  role?: string;
  avatar?: string;
  /** Optional photo beside the quote. */
  image?: string;
  style?: React.CSSProperties;
  className?: string;
}
export declare function Testimonial(props: TestimonialProps): JSX.Element;
