# Types of Errors in Node.js

Node.js errors can broadly be classified into **four types**:

## 1. Standard JavaScript Errors

These are errors defined by JavaScript itself. They occur when code contains invalid operations, incorrect syntax, or references to unavailable variables.

**Common examples:**

| Error | Meaning |
|---|---|
| `SyntaxError` | Invalid JavaScript syntax. |
| `ReferenceError` | Accessing a variable that is not defined. |
| `TypeError` | Performing an operation on an inappropriate data type. |
| `RangeError` | Using a value outside its permitted range. |

**Example:**

```js
const num = null;

console.log(num.toUpperCase());
```

**Output:** `TypeError`

---

## 2. System Errors

System errors occur when Node.js attempts to perform an operation that the operating system cannot complete.

They commonly occur during file handling, networking, and permission-related operations.

**Common examples:**

| Error Code | Meaning |
|---|---|
| `ENOENT` | File or directory not found. |
| `EACCES` | Permission denied. |
| `EEXIST` | File already exists. |
| `EADDRINUSE` | Address or port already in use. |
| `ECONNREFUSED` | Connection refused. |

**Example:**

```js
const fs = require("fs");

try {
    fs.readFileSync("unknown.txt", "utf-8");
} catch (error) {
    console.log(error.code);
}
```

**Output:** `ENOENT`

---

## 3. User-Defined Errors

User-defined errors are errors explicitly created by developers to handle application-specific situations.

Node.js allows us to create custom errors using the built-in `Error` class.

**Example:**

```js
function withdraw(amount) {

    if (amount > 5000) {
        throw new Error("Insufficient withdrawal limit!");
    }

    console.log("Withdrawal successful!");
}

try {
    withdraw(6000);
} catch (error) {
    console.log(error.message);
}
```

**Output:**

```text
Insufficient withdrawal limit!
```

**Use cases:**
- Invalid user input.
- Insufficient account balance.
- Unauthorized access.
- Invalid application conditions.

---

## 4. Assertion Errors

Assertion errors occur when an assertion condition fails.

Node.js provides the built-in `assert` module to check whether a condition is true.

If the condition is false, an `AssertionError` is thrown.

**Example:**

```js
const assert = require("assert");

const age = 15;

assert(age >= 18, "User must be 18 or older");

console.log("Access granted!");
```

**Output:**

```text
AssertionError: User must be 18 or older
```

**Use cases:**
- Testing expected values.
- Checking program assumptions.
- Debugging code.
- Writing unit tests.

---

## Quick Revision

| Type | Meaning |
|---|---|
| Standard JavaScript Errors | Errors caused by invalid JavaScript operations or syntax. |
| System Errors | Errors caused by operating-system-level failures. |
| User-Defined Errors | Errors explicitly created by developers. |
| Assertion Errors | Errors thrown when an assertion condition fails. |

> 🟦 **Remember:** Understanding these four error categories helps you identify why an error occurs and choose the appropriate error-handling technique.