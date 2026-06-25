import { ValidationError } from "../types";

export function isUUID(value: unknown): ValidationError[] {
  if (typeof value !== "string") {
    return [
      {
        rule: "isUUID",
        message: "UUID must be a string",
        code: "INVALID_UUID",
      },
    ];
  }

  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

  if (!uuidRegex.test(value)) {
    return [
      {
        rule: "isUUID",
        message: "Invalid UUID",
        code: "INVALID_UUID",
      },
    ];
  }

  return [];
}
