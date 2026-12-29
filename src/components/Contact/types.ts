export interface ContactFormValues {
  from_name: string;
  from_email: string;
  subject: string;
  message: string;
}

export type ContactFieldName = keyof ContactFormValues;
export type ContactFormErrors = Partial<Record<ContactFieldName, string>>;
