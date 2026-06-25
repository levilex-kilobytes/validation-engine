import { isEmail } from "../src/rules/isEmail";

describe("isEmail", () => {
  test("valid email", () => {
    expect(isEmail("john@example.com")).toEqual([]);
  });

  test("missing @", () => {
    expect(isEmail("johnexample.com").length).toBeGreaterThan(0);
  });

  test("missing domain", () => {
    expect(isEmail("john@").length).toBeGreaterThan(0);
  });

  test("missing local part", () => {
    expect(isEmail("@gmail.com").length).toBeGreaterThan(0);
  });

  test("email with spaces", () => {
    expect(isEmail("john @gmail.com").length).toBeGreaterThan(0);
  });
});
