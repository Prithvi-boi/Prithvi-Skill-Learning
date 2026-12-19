# Handling Standard JavaScript Errors in Node.js

## 1. Introduction

Standard JavaScript Errors occur when JavaScript encounters invalid syntax, incorrect operations, or unexpected values during execution.

Node.js provides built-in error-handling mechanisms to handle these errors without unnecessarily crashing the application.

## 2. Common Standard JavaScript Errors

| Error | Meaning |
|---|---|
| `SyntaxError` | Invalid JavaScript syntax. |
| `ReferenceError` | Accessing a variable that is not declared or available. |
| `TypeError` | Performing an invalid operation on a value. |
| `RangeError` | A value is outside its permitted range. |
| `URIError` | Incorrect usage of URI-related functions. |
| `EvalError` | Error related to `eval()` (rare in modern JavaScript). |

---

## 3. Methods of Handling Errors

### A. try...catch

The most common way to handle runtime JavaScript errors is using `try...catch`.

**Syntax:**

```js
try {
    // Code that might generate an error
} catch (error) {
    // Handle the error
}
```

- `try`: Contains code that might generate an error.
- `catch`: Executes when an error is thrown.
- `error`: Contains the error object.

**Example:**

```js
try {
    console.log(userName);
} catch (error) {
    console.log("Something went wrong!");
    console.log(error.message);
}
```

**Output:**

```text
Something went wrong!
userName is not defined
```

### B. Identifying Errors Using instanceof

We can use the `instanceof` operator to identify the specific type of error.

**Syntax:**

```js
error instanceof ErrorClass
```

**Example:**

```js
try {
    let user = null;
    console.log(user.name);

} catch (error) {

    if (error instanceof TypeError) {
        console.log("Invalid operation on the given value!");
    }

    else if (error instanceof ReferenceError) {
        console.log("Variable is not defined!");
    }

    else {
        console.log("Unknown Error:", error.message);
    }
}
```

**Explanation:**

- `instanceof` checks whether an error object belongs to a particular error class.
- It returns `true` or `false`.
- It helps us handle different errors differently.

### C. Using error.name and error.message

Every standard JavaScript error object provides useful properties.

| Property | Description |
|---|---|
| `error.name` | Returns the name of the error. |
| `error.message` | Returns the error description. |
| `error.stack` | Provides the stack trace showing where the error occurred. |

**Example:**

```js
try {
    JSON.parse("{ invalid json }");

} catch (error) {

    console.log("Name:", error.name);
    console.log("Message:", error.message);

}
```

**Output:**

```text
Name: SyntaxError
Message: Expected property name or '}' in JSON...
```

---

## 4. Handling Different Standard JavaScript Errors

### A. ReferenceError

**Meaning:** Occurs when accessing a variable that has not been declared or is not available in the current scope.

```js
try {
    console.log(userName);

} catch (error) {

    if (error instanceof ReferenceError) {
        console.log("Variable is not defined!");
    }

}
```

### B. TypeError

**Meaning:** Occurs when performing an invalid operation on a particular data type or value.

```js
try {
    let user = null;
    console.log(user.name);

} catch (error) {

    if (error instanceof TypeError) {
        console.log("Invalid operation!");
    }

}
```

### C. RangeError

**Meaning:** Occurs when a value is outside the permitted range.

```js
try {
    let num = 10;
    console.log(num.toFixed(101));

} catch (error) {

    if (error instanceof RangeError) {
        console.log("Value is outside the allowed range!");
    }

}
```

### D. SyntaxError

**Meaning:** Occurs when JavaScript encounters invalid syntax.

```js
try {
    JSON.parse("{ name: Prithvi }");

} catch (error) {

    if (error instanceof SyntaxError) {
        console.log("Invalid JSON format!");
    }

}
```

**Important:** Syntax errors in the actual JavaScript source file generally occur before execution, so a normal `try...catch` cannot catch them. However, runtime syntax errors from operations such as `JSON.parse()` can be caught.

### E. URIError

**Meaning:** Occurs when an invalid URI sequence is passed to URI-related functions.

```js
try {
    decodeURIComponent("%");

} catch (error) {

    if (error instanceof URIError) {
        console.log("Invalid URI encoding!");
    }

}
```

---

## 5. finally Block

The `finally` block executes after the `try` and `catch` blocks, whether an error occurs or not.

**Syntax:**

```js
try {
    // Risky code
} catch (error) {
    // Error handling
} finally {
    // Cleanup code
}
```

**Example:**

```js
try {
    console.log("Executing code...");

    throw new Error("Something went wrong!");

} catch (error) {

    console.log("Error:", error.message);

} finally {

    console.log("Execution completed!");

}
```

**Output:**

```text
Executing code...
Error: Something went wrong!
Execution completed!
```

**Use cases:**
- Closing resources.
- Cleaning up temporary data.
- Releasing locks.
- Performing cleanup operations.

---

> 🟦 **Remember:** The most commonly used approach for handling standard JavaScript runtime errors is `try...catch`, along with `instanceof` when different errors require different handling.