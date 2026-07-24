import { isISODate } from "../src/rules/isISODate";

describe("isISODate", () => {
  describe("structural rules", () => {
    test("extended format", () => {
      expect(isISODate("2026-01-31").length).toBe(0);
    });

    test("wrong format", () => {
      expect(isISODate("19-06-2026").length).toBeGreaterThan(0);
    });

    test("four-digit years", () => {
      expect(isISODate("90-01-31").length).not.toBe(0);
    });

    test("no mixing extended and basic format", () => {
      expect(isISODate("2026-0716").length).not.toBe(0);
    });

    test("rejects slash separated dates", () => {
      expect(isISODate("2026/01/15").length).not.toBe(0);
    });

    test("rejects written out dates", () => {
      expect(isISODate("November 24, 2026").length).not.toBe(0);
    });
  });

  describe("value constraints (Calendar Logic)", () => {
    test("a month is outside the range 1 - 12", () => {
      expect(isISODate("2026-13-01").length).not.toBe(0);
    });

    test("a day that is outside the range 1 - 31", () => {
      expect(isISODate("2026-09-99").length).not.toBe(0);
    });

    test("invalid values for 30-day months", () => {
      expect(isISODate("2026-04-31").length).not.toBe(0);
    });

    test("invalid values for february", () => {
      expect(isISODate("2026-02-30").length).not.toBe(0);
    });
  });

  test("valid date", () => {
    expect(isISODate("2026-06-19")).toEqual([]);
  });

  test("valid datetime", () => {
    expect(isISODate("2026-06-19T10:30:00Z")).toEqual([]);
  });

  test("invalid date", () => {
    expect(isISODate("2026-99-99").length).toBeGreaterThan(0);
  });

  test("random text", () => {
    expect(isISODate("not-a-date").length).toBeGreaterThan(0);
  });
});
