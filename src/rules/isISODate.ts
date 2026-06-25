import { ValidationError } from "../types";

export function isISODate(value: unknown): ValidationError[] {
  if (typeof value !== "string") {
    return [
      {
        rule: "isISODate",
        message: "Date must be a string",
        code: "INVALID_DATE",
      },
    ];
  }

  const date = new Date(value);

  if (isNaN(date.getTime())) {
    return [
      {
        rule: "isISODate",
        message: "Invalid date",
        code: "INVALID_DATE",
      },
    ];
  }

  return [];
}
