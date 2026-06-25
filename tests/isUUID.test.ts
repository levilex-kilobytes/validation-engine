import { isUUID } from "../src/rules/isUUID";

describe("isUUID", () => {
  test("valid uuid", () => {
    expect(isUUID("123e4567-e89b-12d3-a456-426614174000")).toEqual([]);
  });

  test("missing characters", () => {
    expect(isUUID("123e4567-e89b").length).toBeGreaterThan(0);
  });

  test("invalid characters", () => {
    expect(
      isUUID("xxxxxxxx-e89b-12d3-a456-426614174000").length,
    ).toBeGreaterThan(0);
  });

  test("wrong hyphens", () => {
    expect(isUUID("123e4567e89b12d3a456426614174000").length).toBeGreaterThan(
      0,
    );
  });

  test("random string", () => {
    expect(isUUID("hello").length).toBeGreaterThan(0);
  });
});
