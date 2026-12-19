
## Article:

> https://www.mariokandut.com/handling-errors-in-asynchronous-functions-node-js/

---

# Handling Errors in Asynchronous Functions – Node.js

## 1. Introduction

In Node.js, asynchronous operations include tasks such as:

- Reading and writing files.
- Making API requests.
- Communicating with databases.
- Performing network operations.

Unlike synchronous operations, asynchronous operations do not block the execution of the program while waiting for a task to complete.

Therefore, we need appropriate techniques to handle errors that occur during asynchronous execution.

There are **three main ways** to handle errors in asynchronous scenarios:

1. Promise Rejection
2. Try...Catch (Async/Await)
3. Error Propagation

---

## 2. Promise Rejection

### What is Promise Rejection?

A Promise rejection occurs when an asynchronous operation fails or when a Promise is explicitly rejected.

In JavaScript, a Promise has three states:

| State | Description |
|---|---|
| Pending | Operation is still in progress. |
| Fulfilled | Operation completed successfully. |
| Rejected | Operation failed. |

We use the `reject()` function to reject a Promise when an error occurs.

### Example

```js
function divideByTwo(amount) {

    return new Promise((resolve, reject) => {

        if (typeof amount !== "number") {
            reject(new TypeError("Amount must be a number"));
            return;
        }

        if (amount <= 0) {
            reject(new RangeError("Amount must be greater than zero"));
            return;
        }

        if (amount % 2 !== 0) {
            reject(new Error("Amount must be even"));
            return;
        }

        resolve(amount / 2);

    });

}

divideByTwo(3);
```

**Explanation:**

- `resolve()` is called when the operation is successful.
- `reject()` is called when an error occurs.
- The rejected Promise contains the error object.
- The rejection must be handled using `.catch()` or another appropriate mechanism.

### Handling Promise Rejection Using .catch()

```js
divideByTwo(3)

    .then(result => {
        console.log("Result:", result);
    })

    .catch(error => {
        console.log("Error:", error.message);
    });
```

**Output:**

```text
Error: Amount must be even
```

### Handling Different Errors

We can identify different errors using `error.name`, `error.code`, or `instanceof`.

```js
divideByTwo(3)

    .then(result => {
        console.log("Result:", result);
    })

    .catch(error => {

        if (error instanceof TypeError) {
            console.log("Invalid data type!");

        } else if (error instanceof RangeError) {
            console.log("Invalid range!");

        } else {
            console.log("Other error:", error.message);
        }

    });
```

> 🟩 **Remember:** A rejected Promise must be handled. Use `.catch()` to handle Promise rejections and prevent them from becoming unhandled rejections.

### Important Point

When an error is thrown inside a `.then()` or `.catch()` handler, the Promise returned by that handler becomes rejected.

Example:

```js
Promise.resolve()

    .then(() => {
        throw new Error("Something went wrong!");
    })

    .catch(error => {
        console.log(error.message);
    });
```

The thrown error becomes a Promise rejection and is handled by the next `.catch()`.

---

## 3. Try...Catch with Async/Await

### What is Async Try...Catch?

JavaScript allows us to use `try...catch` with asynchronous operations when working with `async/await`.

It provides another way to handle Promise rejections without using `.then()` and `.catch()`.

**Syntax:**

```js
async function functionName() {

    try {
        // Asynchronous operation using await
    } catch (error) {
        // Handle the error
    }

}
```

### Example

```js
function divideByTwo(amount) {

    return new Promise((resolve, reject) => {

        if (typeof amount !== "number") {
            reject(new TypeError("Amount must be a number"));
            return;
        }

        if (amount <= 0) {
            reject(new RangeError("Amount must be greater than zero"));
            return;
        }

        if (amount % 2 !== 0) {
            reject(new Error("Amount must be even"));
            return;
        }

        resolve(amount / 2);

    });

}

async function run() {

    try {

        const result = await divideByTwo(3);
        console.log("Result:", result);

    } catch (error) {

        console.log("Error:", error.message);

    }

}

run();
```

**Output:**

```text
Error: Amount must be even
```

### Explanation

1. `run()` is declared as an asynchronous function using `async`.
2. `await` waits for the Promise returned by `divideByTwo()`.
3. If the Promise is fulfilled, the result is stored in `result`.
4. If the Promise is rejected, execution moves to the `catch` block.
5. The error is handled inside the `catch` block.

### Handling Errors with Async/Await Without Creating a Promise Manually

An `async` function automatically returns a Promise.

We can throw errors directly inside an async function.

```js
async function divideByTwo(amount) {

    if (typeof amount !== "number") {
        throw new TypeError("Amount must be a number");
    }

    if (amount <= 0) {
        throw new RangeError("Amount must be greater than zero");
    }

    if (amount % 2 !== 0) {
        throw new Error("Amount must be even");
    }

    return amount / 2;

}

async function run() {

    try {

        const result = await divideByTwo(4);
        console.log("Result:", result);

    } catch (error) {

        console.log("Error:", error.message);

    }

}

run();
```

**Output:**

```text
Result: 2
```

If an error is thrown inside an async function, its returned Promise becomes rejected.

> 🟦 **Remember:** `try...catch` with `async/await` is an alternative to using `.then()` and `.catch()` for handling Promise rejections.

---

## 4. Error Propagation

### What is Error Propagation?

Error Propagation means passing an error from one function to its caller instead of handling it immediately where it occurs.

The calling function becomes responsible for handling that error.

**In simple words:** If one function cannot properly handle an error, it can pass the error to another function that knows how to handle it.

### Example

```js
async function divideByTwo(amount) {

    if (typeof amount !== "number") {
        throw new TypeError("Amount must be a number");
    }

    if (amount <= 0) {
        throw new RangeError("Amount must be greater than zero");
    }

    if (amount % 2 !== 0) {
        throw new Error("Amount must be even");
    }

    return amount / 2;

}

async function run() {

    try {

        const result = await divideByTwo(3);
        console.log("Result:", result);

    } catch (error) {

        if (error instanceof TypeError) {
            throw new Error("Invalid data type!");

        } else if (error instanceof RangeError) {
            throw new Error("Invalid range!");

        } else {
            throw error;
        }

    }

}

run().catch(error => {
    console.log("Error caught:", error.message);
});
```

**Output:**

```text
Error caught: Amount must be even
```

### Explanation

1. `divideByTwo()` throws an error because the amount is odd.
2. The error is passed to the `catch` block inside `run()`.
3. The `catch` block checks the error type.
4. Since it is not a `TypeError` or `RangeError`, the original error is thrown again using `throw error`.
5. The Promise returned by `run()` becomes rejected.
6. The final `.catch()` handles the propagated error.

### Why is Error Propagation Useful?

- It separates error generation from error handling.
- It allows higher-level functions to handle errors.
- It avoids handling every error inside individual functions.
- It helps maintain cleaner and more organized code.

> 🟩 **Remember:** Error propagation allows errors to travel through multiple functions until they reach a suitable place where they can be handled.

### When Should We Propagate Errors?

Propagate an error when the current function cannot properly handle it.

For example:

- A database operation fails.
- A network request fails even after retry attempts.
- A function encounters an unexpected error that its caller should handle.

**Best Practice:** Handle errors at the highest appropriate level, such as the main application entry point, when lower-level functions cannot resolve them.

---

## 5. Developer Errors vs Operational Errors

Asynchronous operations can produce both developer errors and operational errors.

| Type | Description | Example |
|---|---|---|
| Developer Errors | Errors caused by incorrect logic or invalid input. | Passing a string instead of a number. |
| Operational Errors | Errors caused by external or runtime conditions. | Database unavailable or network request failing. |

**Examples:**

**Developer Error:**

```js
async function divide(amount) {

    if (typeof amount !== "number") {
        throw new TypeError("Amount must be a number");
    }

}
```

**Operational Error:**

```js
const fs = require("fs/promises");

async function readFile() {

    try {

        const data = await fs.readFile("unknown.txt", "utf-8");
        console.log(data);

    } catch (error) {

        console.log("File operation failed:", error.code);

    }

}

readFile();
```

The file may not exist, or the operating system may deny access.

**Important:** The handling pattern for operational errors is similar: await the asynchronous operation, catch the error, and decide what to do (retry, return an error response, or perform another action).
