export function coerceValue(value: unknown, isEmail: boolean): unknown {
  if (typeof value !== "string") {
    return value;
  }

  let result = value.trim();

  if (isEmail) {
    result = result.toLowerCase();
  }

  return result;
}
