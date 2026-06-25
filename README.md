# Input Validation Engine

## What This Library Does

The Input Validation Engine is a simple TypeScript library that helps developers validate user input.Instead of writing validation logic in multiple places, developers can use reusable validation rules and a single validation function.Also it returns detailed validation results instead of only returning true or false.

The library supports:

- Required field validation
- Email validation
- Phone number validation (E.164 format)
- URL validation
- ISO 8601 date validation
- UUID validation
- Strong password validation
- Multiple validation rules at once
- Optional input coercion

---

## Installation

Clone the project:

```bash
git clone <repository-url>
cd validation-engine
```

Install dependencies:

```bash
npm install
```

---

## Running Tests

Run all tests:

```bash
npm test
```

Run tests in watch mode:

```bash
npm test -- --watch
```

---

## Basic Usage

Import the validation function and rules:

```ts
import { validate } from "./src/validate";
import { isRequired } from "./src/rules/isRequired";
```

Validate a value:

```ts
const result = validate("John", [isRequired]);

console.log(result);
```

Output:

```json
{
  "valid": true,
  "originalValue": "John",
  "value": "John",
  "errors": []
}
```

---

## Available Rules

### isRequired

Checks whether a value exists.

Examples:

```ts
isRequired("John");
isRequired("");
```

---

### isEmail

Checks whether a value is a valid email address.

Examples:

```ts
isEmail("student@example.com");
isEmail("invalid-email");
```

---

### isPhoneNumber

Checks whether a phone number follows E.164 format.

Examples:

```ts
isPhoneNumber("+254712345678");
isPhoneNumber("0712345678");
```

---

### isURL

Checks whether a value is a valid URL.

Examples:

```ts
isURL("https://example.com");
isURL("example.com");
```

---

### isISODate

Checks whether a value is a valid ISO 8601 date.

Supported formats:

```text
2026-06-19
2026-06-19T10:30:00Z
```

Examples:

```ts
isISODate("2026-06-19");
isISODate("19-06-2026");
```

---

### isUUID

Checks whether a value is a valid UUID.

Examples:

```ts
isUUID("123e4567-e89b-12d3-a456-426614174000");
```

---

### isStrongPassword

Checks whether a password:

- Has at least 8 characters
- Contains at least one uppercase letter
- Contains at least one digit
- Contains at least one special character

Examples:

```ts
isStrongPassword("Password1!");
```

---

## Validation Result Format

Every validation returns a ValidationResult object.

Example:

```json
{
  "valid": false,
  "originalValue": "bad-email",
  "value": "bad-email",
  "errors": [
    {
      "rule": "isEmail",
      "message": "Invalid email address",
      "code": "INVALID_EMAIL"
    }
  ]
}
```

### Properties

| Property      | Description                         |
| ------------- | ----------------------------------- |
| valid         | Indicates whether validation passed |
| originalValue | Original value before coercion      |
| value         | Final value after coercion          |
| errors        | List of validation errors           |

---

## Using Multiple Rules

You can validate a value against multiple rules.

Example:

```ts
const result = validate("student@example.com", [isRequired, isEmail]);
```

Example with failures:

```ts
const result = validate("", [isRequired, isEmail]);
```

The validation engine returns all errors found.

---

## Using Coercion

Coercion is optional.

Enable it by passing:

```ts
{
  coerce: true;
}
```

Example:

```ts
const result = validate("  STUDENT@EXAMPLE.COM  ", [isEmail], {
  coerce: true,
});
```

Result:

```json
{
  "valid": true,
  "originalValue": "  STUDENT@EXAMPLE.COM  ",
  "value": "student@example.com",
  "errors": []
}
```

---

## Coercion Decisions

Coercion is disabled by default.

When enabled:

### Whitespace Trimming

Leading and trailing whitespace is removed.

Example:

```text
"  hello@example.com  "
```

becomes

```text
"hello@example.com"
```

### Email Lowercasing

Email values are converted to lowercase.

Example:

```text
"STUDENT@EXAMPLE.COM"
```

becomes

```text
"student@example.com"
```

### What Is Not Coerced

The library does not:

- Remove internal spaces
- Convert phone numbers
- Convert URLs
- Convert dates
- Modify UUIDs

This helps prevent unexpected changes to user data.

---

## Examples

### Example 1: Required Validation

```ts
validate("", [isRequired]);
```

Result:

```json
{
  "valid": false
}
```

---

### Example 2: Email Validation

```ts
validate("student@example.com", [isEmail]);
```

Result:

```json
{
  "valid": true
}
```

---

### Example 3: Multiple Rules

```ts
validate("student@example.com", [isRequired, isEmail]);
```

Result:

```json
{
  "valid": true
}
```

---

## Known Limitations

- Email validation uses regular expressions and does not verify whether the email exists.
- URL validation checks format only.
- Phone validation only supports E.164 format.
- Date validation checks formatting and parsing but does not connect to external calendar systems.
- Password validation checks minimum requirements only.

---

## Author

title:Input-Validation-Engine.
authorname:levilexkilobytes.

Built using TypeScript and Jest.
