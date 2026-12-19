# Uncaught Exceptions in Node.js

## 1. What are Uncaught Exceptions?

An **Uncaught Exception** is an error that occurs during program execution but is not handled by an appropriate error-handling mechanism.

When an exception is not handled, Node.js normally terminates the application.

**In simple words:** An error occurs, but nobody handles it, so the program crashes.

---

## 2. Example of an Uncaught Exception

```js
console.log("Program started");

throw new Error("Something went wrong!");

console.log("Program ended");
```

**Output:**

```text
Program started

Error: Something went wrong!
```

**Explanation:**

1. The program starts execution.
2. An error is manually thrown using `throw`.
3. There is no `try...catch` to handle the error.
4. Node.js terminates the program.
5. `Program ended` is never executed.

---

## 3. Handling Uncaught Exceptions

Node.js provides an event called `uncaughtException` through the built-in `process` object.

We can listen for this event using `process.on()`.

**Syntax:**

```js
process.on("uncaughtException", (error) => {
    // Handle or log the uncaught exception
});
```

### Example

```js
process.on("uncaughtException", (error) => {
    console.log("Uncaught Error:", error.message);
});

console.log("Program started");

throw new Error("Something went wrong!");

console.log("Program ended");
```

**Output:**

```text
Program started
Uncaught Error: Something went wrong!
```

The event listener receives the uncaught error and allows us to log information about it.

---

## 4. Important Points to Remember

1. Uncaught exceptions are errors that are not handled by the application.
2. They normally cause the Node.js process to terminate.
3. `process.on("uncaughtException", callback)` listens for uncaught exceptions.
4. The error object provides information about the exception.
5. It is mainly useful for logging errors and performing emergency cleanup.
6. It should not be used as a replacement for normal error handling.
7. After an uncaught exception, the application may be in an unexpected state.

> 🟨 **Important:** Node.js recommends shutting down the application after an uncaught exception rather than attempting to continue running it.
