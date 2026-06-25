import { isRequired } from "../src/rules/isRequired";

describe("isRequired", () => {
  test("should fail for empty string", () => {
    expect(isRequired("").length).toBeGreaterThan(0);
  });

  test("should fail for whitespace", () => {
    expect(isRequired("   ").length).toBeGreaterThan(0);
  });

  test("should fail for null", () => {
    expect(isRequired(null).length).toBeGreaterThan(0);
  });

  test("should fail for undefined", () => {
    expect(isRequired(undefined).length).toBeGreaterThan(0);
  });

  test("should pass for valid value", () => {
    expect(isRequired("John")).toEqual([]);
  });
});
