import { isStrongPassword } from "../src/rules/isStrongPassword";

describe("isStrongPassword", () => {
  test("valid password", () => {
    expect(isStrongPassword("Password1!")).toEqual([]);
  });

  test("too short", () => {
    expect(isStrongPassword("Pass1!").length).toBeGreaterThan(0);
  });

  test("missing uppercase", () => {
    expect(isStrongPassword("password1!").length).toBeGreaterThan(0);
  });

  test("missing digit", () => {
    expect(isStrongPassword("Password!").length).toBeGreaterThan(0);
  });

  test("missing special character", () => {
    expect(isStrongPassword("Password1").length).toBeGreaterThan(0);
  });
});
