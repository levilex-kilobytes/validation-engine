import { ValidationError } from "../types";

export function isStrongPassword(value: unknown): ValidationError[] {
  const errors: ValidationError[] = [];

  if (typeof value !== "string") {
    return [
      {
        rule: "isStrongPassword",
        message: "Password must be a string",
        code: "INVALID_PASSWORD",
      },
    ];
  }

  if (value.length < 8) {
    errors.push({
      rule: "isStrongPassword",
      message: "Minimum 8 characters",
      code: "PASSWORD_LENGTH",
    });
  }

  if (!/[A-Z]/.test(value)) {
    errors.push({
      rule: "isStrongPassword",
      message: "Missing uppercase letter",
      code: "PASSWORD_UPPERCASE",
    });
  }

  if (!/\d/.test(value)) {
    errors.push({
      rule: "isStrongPassword",
      message: "Missing digit",
      code: "PASSWORD_DIGIT",
    });
  }

  if (!/[!@#$%^&*]/.test(value)) {
    errors.push({
      rule: "isStrongPassword",
      message: "Missing special character",
      code: "PASSWORD_SPECIAL",
    });
  }

  return errors;
}
