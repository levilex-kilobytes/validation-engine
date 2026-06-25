import { ValidationError } from "../types";

export function isURL(value: unknown): ValidationError[] {
  if (typeof value !== "string") {
    return [
      {
        rule: "isURL",
        message: "URL must be a string",
        code: "INVALID_URL",
      },
    ];
  }

  const urlRegex = /^https?:\/\/[^\s]+$/;

  if (!urlRegex.test(value)) {
    return [
      {
        rule: "isURL",
        message: "Invalid URL",
        code: "INVALID_URL",
      },
    ];
  }

  return [];
}
