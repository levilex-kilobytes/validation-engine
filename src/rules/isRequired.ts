import { ValidationError } from "../types";

export function isRequired(value: unknown): ValidationError[] {
  if (
    value === null ||
    value === undefined ||
    (typeof value === "string" && value.trim() === "")
  ) {
    return [
      {
        rule: "isRequired",
        message: "Value is required",
        code: "REQUIRED",
      },
    ];
  }

  return [];
}
