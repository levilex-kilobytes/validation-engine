import { isPhoneNumber } from "../src/rules/isPhoneNumber";

describe("isPhoneNumber", () => {
  test("valid phone number", () => {
    expect(isPhoneNumber("+254712345678")).toEqual([]);
  });

  test("missing plus sign", () => {
    expect(isPhoneNumber("254712345678").length).toBeGreaterThan(0);
  });

  test("contains letters", () => {
    expect(isPhoneNumber("+254abc123").length).toBeGreaterThan(0);
  });

  test("contains spaces", () => {
    expect(isPhoneNumber("+254 712345678").length).toBeGreaterThan(0);
  });

  test("too short", () => {
    expect(isPhoneNumber("+12").length).toBeGreaterThan(0);
  });
});
