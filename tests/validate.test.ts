import { validate } from "../src/validate";
import { isRequired } from "../src/rules/isRequired";
import { isEmail } from "../src/rules/isEmail";

describe("validate", () => {
  test("single rule pass", () => {
    const result = validate("John", [isRequired]);

    expect(result.valid).toBe(true);
  });

  test("single rule fail", () => {
    const result = validate("", [isRequired]);

    expect(result.valid).toBe(false);
  });

  test("multiple rules pass", () => {
    const result = validate("john@example.com", [isRequired, isEmail]);

    expect(result.valid).toBe(true);
  });

  test("multiple rules fail", () => {
    const result = validate("", [isRequired, isEmail]);

    expect(result.valid).toBe(false);
  });

  test("coercion works", () => {
    const result = validate("  JOHN@EXAMPLE.COM  ", [isEmail], {
      coerce: true,
    });

    expect(result.value).toBe("john@example.com");
  });
});
