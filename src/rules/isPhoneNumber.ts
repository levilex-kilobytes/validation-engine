import { ValidationError } from "../types";

export function isPhoneNumber(value: unknown): ValidationError[] {
  if (typeof value !== "string") {
    return [
      {
        rule: "isPhoneNumber",
        message: "Phone number must be a string",
        code: "INVALID_PHONE",
      },
    ];
  }

  const phoneRegex = /^\+[1-9]\d{7,14}$/;
  if (!phoneRegex.test(value)) {
    return [
      {
        rule: "isPhoneNumber",
        message: "Invalid phone number",
        code: "INVALID_PHONE",
      },
    ];
  }

  return [];
}
