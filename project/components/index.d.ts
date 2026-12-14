// AVIORA — component types (documentation). components/bundle.js assigns window.Ds_9df278 and expects React 18 on the page.
import type * as React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary = navy on Paper, gold on Night · secondary/outline = bordered · accent = gold fill · ghost = on photos · link = text with arrow */
  variant?: 'primary' | 'secondary' | 'outline' | 'accent' | 'ghost' | 'link';
  size?: 'sm' | 'md' | 'lg';
  arrow?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  /** Use on `surface-brand` panels so secondary and link buttons read in light ink. */
  onBrand?: boolean;
  /** Renders an <a> instead of a <button>. */
  href?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}
export declare function Button(props: ButtonProps): JSX.Element;

export interface IconButtonProps {
  /** A glyph or element. Default ▶ (play). */
  icon?: React.ReactNode;
  /** Required: the accessible name. */
  label: string;
  variant?: 'gold' | 'navy' | 'light';
  /** Diameter in px (44 and up). */
  size?: number;
  onClick?: () => void;
  style?: React.CSSProperties;
  className?: string;
}
export declare function IconButton(props: IconButtonProps): JSX.Element;

export interface BadgeProps {
  tone?: 'gold' | 'cream' | 'navy' | 'signal' | 'outline' | 'light';
  children?: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}
export declare function Badge(props: BadgeProps): JSX.Element;

export interface TagProps {
  children?: React.ReactNode;
  selected?: boolean;
  onClick?: () => void;
  style?: React.CSSProperties;
  className?: string;
}
export declare function Tag(props: TagProps): JSX.Element;

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'style'> {
  label?: string;
  hint?: string;
  /** Shown in `danger` under the field; sets aria-invalid. */
  error?: string;
  /** box = bordered field · underline = bottom line only (newsletter rows). */
  variant?: 'box' | 'underline';
  multiline?: boolean;
  rows?: number;
  style?: React.CSSProperties;
  className?: string;
}
export declare function Input(props: InputProps): JSX.Element;

export interface SelectOption { value: string; label: string; }
export interface SelectProps {
  label?: string;
  placeholder?: string;
  options?: Array<string | SelectOption>;
  value?: string;
  onChange?: (value: string) => void;
  dense?: boolean;
  id?: string;
  name?: string;
  required?: boolean;
  style?: React.CSSProperties;
  className?: string;
}
export declare function Select(props: SelectProps): JSX.Element;

export interface CheckboxProps {
  label?: React.ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  type?: 'checkbox' | 'radio';
  name?: string;
  value?: string;
  style?: React.CSSProperties;
  className?: string;
}
export declare function Checkbox(props: CheckboxProps): JSX.Element;

export interface SectionHeadingProps {
  title: React.ReactNode;
  eyebrow?: string;
  intro?: string;
  /** rule = centred, double gold rule (browsing) · marker = cinnabar bar, start-aligned (editorial, itineraries) */
  variant?: 'rule' | 'marker';
  align?: 'start' | 'center';
  /** On `surface-brand` panels. */
  inverse?: boolean;
  level?: 1 | 2 | 3;
  style?: React.CSSProperties;
  className?: string;
}
export declare function SectionHeading(props: SectionHeadingProps): JSX.Element;

export interface BookingBarProps {
  /** Field names; each renders a labelled select. */
  fields?: string[];
  options?: Record<string, string[]>;
  cta?: string;
  onSearch?: (values: Record<string, string>) => void;
  /** Adds padding and the panel shadow, for overlapping a hero photo. */
  floating?: boolean;
  style?: React.CSSProperties;
  className?: string;
}
export declare function BookingBar(props: BookingBarProps): JSX.Element;

export interface PriceTagProps {
  amount: string | number;
  unit?: string;
  prefix?: string;
  /** Default $; use ¥ / € / AED as needed. */
  currency?: string;
  underline?: boolean;
  /** On `surface-brand` panels. */
  inverse?: boolean;
  size?: number;
  style?: React.CSSProperties;
  className?: string;
}
export declare function PriceTag(props: PriceTagProps): JSX.Element;

export interface StayCardProps {
  image: string;
  title: string;
  price?: string | number;
  unit?: string;
  currency?: string;
  prefix?: string;
  location?: string;
  meta?: string;
  badge?: string;
  cta?: string;
  /** Makes the whole card a link. */
  href?: string;
  onClick?: () => void;
  style?: React.CSSProperties;
  className?: string;
}
export declare function StayCard(props: StayCardProps): JSX.Element;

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

export interface StatItem { value: string; label: string; }
export interface StatBandProps {
  stats: StatItem[];
  /** navy = brand panel · gold (or paper) = tinted band with gold numerals */
  tone?: 'navy' | 'gold' | 'paper';
  style?: React.CSSProperties;
  className?: string;
}
export declare function StatBand(props: StatBandProps): JSX.Element;

export interface FeatureDetail { label: string; value: string; }
export interface FeatureSplitProps {
  image: string;
  eyebrow?: string;
  title: string;
  price?: string | number;
  unit?: string;
  currency?: string;
  details?: FeatureDetail[];
  cta?: string;
  onCta?: () => void;
  href?: string;
  reverse?: boolean;
  style?: React.CSSProperties;
  className?: string;
}
export declare function FeatureSplit(props: FeatureSplitProps): JSX.Element;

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

export interface TabsProps {
  tabs: string[];
  value?: string;
  onChange?: (tab: string) => void;
  style?: React.CSSProperties;
  className?: string;
}
export declare function Tabs(props: TabsProps): JSX.Element;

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

export interface RouteProgressProps {
  stops: string[];
  /** Index of the current stop. */
  current?: number;
  onSelect?: (index: number) => void;
  style?: React.CSSProperties;
  className?: string;
}
export declare function RouteProgress(props: RouteProgressProps): JSX.Element;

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

export interface EnquiryValues { name: string; email: string; phone?: string; travellers?: string; interests: string[]; month?: string; budget?: string; message?: string; consent: boolean; }
export interface EnquiryFormProps {
  /** Override any copy: eyebrow, title, intro, name, email, phone, interests, month, travellers, budget, message, consent, submit, note, required, email_bad, thanks_title, thanks. */
  labels?: Partial<Record<string, string>>;
  interests?: string[];
  months?: string[];
  travellers?: string[];
  budgets?: string[];
  phone?: string;
  /** plain = raised card · brand = navy panel */
  variant?: 'plain' | 'brand';
  /** Called with the values after validation; send them to your CRM or inbox. */
  onSubmit?: (values: EnquiryValues) => void;
  style?: React.CSSProperties;
  className?: string;
}
export declare function EnquiryForm(props: EnquiryFormProps): JSX.Element;

export interface PlanningBandProps {
  eyebrow?: string;
  title?: string;
  text?: string;
  cta?: string;
  onCta?: () => void;
  href?: string;
  secondary?: string;
  onSecondary?: () => void;
  phone?: string;
  phoneLabel?: string;
  /** Optional photo behind a navy wash. */
  image?: string;
  style?: React.CSSProperties;
  className?: string;
}
export declare function PlanningBand(props: PlanningBandProps): JSX.Element;

export interface ProcessStep { title: string; text?: string; meta?: string; }
export interface ProcessStepsProps {
  steps: ProcessStep[];
  /** row = across the page · column = stacked */
  variant?: 'row' | 'column';
  style?: React.CSSProperties;
  className?: string;
}
export declare function ProcessSteps(props: ProcessStepsProps): JSX.Element;

export interface TrustItem { label: string; detail?: string; /** Supplied logo file; never drawn. */ logo?: string; }
export interface TrustBarProps {
  title?: string;
  items: TrustItem[];
  rating?: { score: string; label: string };
  variant?: 'plain' | 'tinted';
  style?: React.CSSProperties;
  className?: string;
}
export declare function TrustBar(props: TrustBarProps): JSX.Element;

export interface BentoItem {
  /** l = 2×2 · w = 2×1 · t = 1×2 · s = 1×1 */
  size?: 'l' | 'w' | 't' | 's';
  image?: string;
  eyebrow?: string;
  title: string;
  meta?: string;
  href?: string;
}
export interface BentoGridProps {
  items: BentoItem[];
  style?: React.CSSProperties;
  className?: string;
}
export declare function BentoGrid(props: BentoGridProps): JSX.Element;

declare global { interface Window { Ds_9df278: { Button: typeof Button; IconButton: typeof IconButton; Badge: typeof Badge; Tag: typeof Tag; Input: typeof Input; Select: typeof Select; Checkbox: typeof Checkbox; SectionHeading: typeof SectionHeading; BookingBar: typeof BookingBar; PriceTag: typeof PriceTag; StayCard: typeof StayCard; ServiceItem: typeof ServiceItem; PostCard: typeof PostCard; Testimonial: typeof Testimonial; StatBand: typeof StatBand; FeatureSplit: typeof FeatureSplit; SiteHeader: typeof SiteHeader; Tabs: typeof Tabs; Dialog: typeof Dialog; Toast: typeof Toast; RouteProgress: typeof RouteProgress; DayItem: typeof DayItem; EnquiryForm: typeof EnquiryForm; PlanningBand: typeof PlanningBand; ProcessSteps: typeof ProcessSteps; TrustBar: typeof TrustBar; BentoGrid: typeof BentoGrid } } }
