import { isURL } from "../src/rules/isURL";

describe("isURL", () => {
  test("https url", () => {
    expect(isURL("https://example.com")).toEqual([]);
  });

  test("http url", () => {
    expect(isURL("http://example.com")).toEqual([]);
  });

  test("missing protocol", () => {
    expect(isURL("example.com").length).toBeGreaterThan(0);
  });

  test("random text", () => {
    expect(isURL("hello").length).toBeGreaterThan(0);
  });

  test("broken url", () => {
    expect(isURL("https:/example").length).toBeGreaterThan(0);
  });
});
