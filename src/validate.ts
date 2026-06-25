import { ValidationRule, ValidationResult } from "./types";
import { coerceValue } from "./coerce";

export function validate(
  value: unknown,
  rules: ValidationRule[],
  options = { coerce: false },
): ValidationResult {
  const originalValue = value;

  let finalValue = value;

  const hasEmailRule = rules.some((rule) => rule.name === "isEmail");

  if (options.coerce) {
    finalValue = coerceValue(value, hasEmailRule);
  }

  const errors = rules.flatMap((rule) => rule(finalValue));

  return {
    valid: errors.length === 0,
    originalValue,
    value: finalValue,
    errors,
  };
}
