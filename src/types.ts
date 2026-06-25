export interface ValidationError {
  rule: string;
  message: string;
  code: string;
}

export interface ValidationResult {
  valid: boolean;
  originalValue: unknown;
  value: unknown;
  errors: ValidationError[];
}

export type ValidationRule = (value: unknown) => ValidationError[];
