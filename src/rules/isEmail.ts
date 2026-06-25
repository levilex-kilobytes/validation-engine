import { ValidationError } from "../types";

export function isEmail(value: unknown): ValidationError[] {
  if (typeof value !== "string") {
    return [
      {
        rule: "isEmail",
        message: "Email must be a string",
        code: "INVALID_EMAIL",
      },
    ];
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(value)) {
    return [
      {
        rule: "isEmail",
        message: "Invalid email address",
        code: "INVALID_EMAIL",
      },
    ];
  }

  return [];
}
