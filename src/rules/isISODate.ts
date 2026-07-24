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

  const parts = value.split("-");
  if (parts.length < 3 || parts[0].length !== 4) {
    return [
      {
        rule: "isISODate",
        message: "Year must have exactly 4 digits",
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
  const [year, month, day] = value.split("T")[0].split("-").map(Number);

  const isLeapYear = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;

  if (month === 2) {
    const maxDays = isLeapYear ? 29 : 28;

    if (day > maxDays) {
      return [
        {
          rule: "isISODate",
          message: "Invalid date",
          code: "INVALID_DATE",
        },
      ];
    }
  }

  if ([4, 6, 9, 11].includes(month) && day > 30) {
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
