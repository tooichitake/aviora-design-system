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
