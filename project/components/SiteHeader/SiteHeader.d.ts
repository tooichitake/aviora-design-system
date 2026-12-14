export interface LanguageOption { code: string; label: string; }
export interface SiteHeaderProps {
  /** Set in type as the wordmark. Default AVIORA. */
  brand?: string;
  tagline?: string;
  links?: string[];
  active?: string;
  onNavigate?: (link: string) => void;
  phone?: string;
  cta?: string;
  onCta?: () => void;
  /** e.g. [{code:'en',label:'EN'},{code:'zh',label:'中文'},{code:'ar',label:'عربي'}] */
  languages?: LanguageOption[];
  lang?: string;
  onLanguage?: (code: string) => void;
  /** light = paper bar · navy = brand bar · glass = navy blur over a hero */
  variant?: 'light' | 'navy' | 'glass';
  style?: React.CSSProperties;
  className?: string;
}
export declare function SiteHeader(props: SiteHeaderProps): JSX.Element;
