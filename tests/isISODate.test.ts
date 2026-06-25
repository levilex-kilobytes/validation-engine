import { isISODate } from "../src/rules/isISODate";

describe("isISODate", () => {
  test("valid date", () => {
    expect(isISODate("2026-06-19")).toEqual([]);
  });

  test("valid datetime", () => {
    expect(isISODate("2026-06-19T10:30:00Z")).toEqual([]);
  });

  test("wrong format", () => {
    expect(isISODate("19-06-2026").length).toBeGreaterThan(0);
  });

  test("invalid date", () => {
    expect(isISODate("2026-99-99").length).toBeGreaterThan(0);
  });

  test("random text", () => {
    expect(isISODate("not-a-date").length).toBeGreaterThan(0);
  });
});
