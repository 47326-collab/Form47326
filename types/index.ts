export interface FormData {
  email: string;
  fullName: string;
  education: string;
  profession: string;
  purpose: string;
  interest_admission: boolean;
  interest_sourcing: boolean;
  screenshot: File | null;
}

export interface FieldValidation {
  isValid: boolean;
  hasError: boolean;
  isTouched: boolean;
}

export type ValidationState = Record<keyof Omit<FormData, 'interest_admission' | 'interest_sourcing'>, FieldValidation>;

export interface StatCard {
  icon: React.ReactNode;
  label: string;
  value: string;
}

export interface CheckboxOption {
  id: string;
  name: keyof Pick<FormData, 'interest_admission' | 'interest_sourcing'>;
  title: string;
  description: string;
  value: string;
}

export interface PaymentInfo {
  label: string;
  value: string;
  copyable?: boolean;
  copyId?: string;
}

export interface SubmitPayload {
  email: string;
  fullName: string;
  education: string;
  profession: string;
  purpose: string;
  interest_admission: boolean;
  interest_sourcing: boolean;
  fileName: string;
  fileType: string;
  fileData: string;
}
