# 📞 Callbacks in Node.js

## 1. What is a Callback?

A **callback** is a function passed as an argument to another function, which is then called (invoked) by that function.

In Node.js, callbacks are commonly used to handle asynchronous operations such as:

- Reading files
- Writing files
- Making HTTP requests
- Handling events
- Performing database operations

### Example: Basic Callback

```ts
function greet(name: string, callback: () => void) {
    console.log(`Hello ${name}`);

    callback();
}

function sayGoodbye() {
    console.log("Goodbye!");
}

greet("Prithvi", sayGoodbye);
```

**Output:**

```text
Hello Prithvi
Goodbye!
```

### Explanation

1. `sayGoodbye` is passed as an argument to `greet()`.
2. `greet()` executes its own code.
3. `greet()` invokes the callback.
4. `sayGoodbye()` gets executed.

<font color="#22C55E">**Remember:**</font> A callback is simply a function passed to another function to be executed later or at a particular point.

---

## 2. Synchronous Callbacks

A synchronous callback executes immediately when the function invokes it.

### Example

```ts
function calculate(
    a: number,
    b: number,
    callback: (result: number) => void
) {
    const result = a + b;

    callback(result);
}

calculate(10, 20, (result) => {
    console.log(result);
});
```

**Output:**

```text
30
```

Here, the callback executes immediately after the calculation.

<font color="#3B82F6">**Important:**</font> Not every callback is asynchronous. A callback can be synchronous or asynchronous depending on how the function uses it.

---

## 3. Asynchronous Callbacks

An asynchronous callback is executed after an asynchronous operation completes.

This is where callbacks become important in Node.js.

### Example: setTimeout()

```ts
console.log("Start");

setTimeout(() => {
    console.log("Task Completed");
}, 2000);

console.log("End");
```

**Output:**

```text
Start
End
Task Completed
```

### Explanation

1. `"Start"` executes.
2. `setTimeout()` schedules a callback.
3. Node.js continues executing other code without waiting for the timer.
4. `"End"` executes.
5. After the timer becomes eligible, the callback executes.

<font color="#22C55E">**Remember:**</font> Node.js doesn't block the main JavaScript execution while waiting for the timer.

---

## 4. Callbacks in Node.js File Handling

Let's understand how Node.js uses callbacks for actual file operations.

The `fs` module provides asynchronous file-handling methods.

### Example: Reading a File

```ts
import fs from "node:fs";

console.log("Reading file...");

fs.readFile("demo.txt", "utf-8", (error, data) => {

    if (error) {
        console.log("Error:", error);
        return;
    }

    console.log(data);

});

console.log("Other code executing...");
```

**Possible Output:**

```text
Reading file...
Other code executing...
Content of demo.txt
```

### Explanation

1. `fs.readFile()` starts the file-reading operation.
2. Node.js does not synchronously wait for the file to be read.
3. The callback is registered to handle the result.
4. Other JavaScript code continues executing.
5. Once the file-reading operation completes, Node.js invokes the callback.
6. The callback receives the file content or an error.

### Understanding the callback parameters

```ts
(error, data) => {

    if (error) {
        console.log(error);
        return;
    }

    console.log(data);

}
```

| Parameter | Meaning |
|---|---|
| `error` | Contains an error if the operation fails |
| `data` | Contains the file content if the operation succeeds |

<font color="#F59E0B">**Important:**</font> This is called the Error-First Callback pattern.

Node.js conventionally places the error as the first callback argument, followed by the successful result.

---

## 5. Error-First Callbacks

In Node.js, many asynchronous APIs follow the Error-First Callback convention.

### Structure

```ts
function callback(error, result) {

    if (error) {
        // Handle error
        return;
    }

    // Handle successful result
}
```

### Example

```ts
import fs from "node:fs";

fs.readFile("demo.txt", "utf-8", (error, data) => {

    if (error) {
        console.log("File not found!");
        return;
    }

    console.log("File Content:", data);

});
```

<font color="#22C55E">**Remember:**</font> If the operation succeeds, `error` is generally `null`. If it fails, `error` contains the error information.

---

## 6. Callback Hell

When multiple asynchronous operations depend on each other, we sometimes end up nesting callbacks inside callbacks.

This makes code difficult to read and maintain.

### Example

```ts
setTimeout(() => {

    console.log("Task 1");

    setTimeout(() => {

        console.log("Task 2");

        setTimeout(() => {

            console.log("Task 3");

        }, 1000);

    }, 1000);

}, 1000);
```

This structure is commonly called **Callback Hell** or the Pyramid of Doom.

### Why is Callback Hell a problem?

- Code becomes deeply nested.
- Readability decreases.
- Error handling becomes complicated.
- Maintaining the code becomes difficult.

### Solution

JavaScript introduced Promises as a better way to manage asynchronous operations.

Later, `async/await` made Promise-based code easier to read.

---

## 7. Callbacks vs Promises vs Async/Await

| Feature | Callbacks | Promises | Async/Await |
|---|---|---|---|
| Basic concept | Pass a function | Promise object | Syntax built on Promises |
| Error handling | Error-first convention | `.catch()` | `try...catch` |
| Chaining | Nested callbacks | `.then()` chaining | Sequential-looking code |
| Readability | Can become difficult | Better | Usually cleaner |

### Same operation using different approaches

**Callback:**

```ts
fs.readFile("demo.txt", "utf-8", (error, data) => {
    if (error) return console.log(error);

    console.log(data);
});
```

**Promise:**

```ts
import fs from "node:fs/promises";

fs.readFile("demo.txt", "utf-8")
    .then(data => console.log(data))
    .catch(error => console.log(error));
```

**Async/Await:**

```ts
import fs from "node:fs/promises";

async function readFile() {
    try {
        const data = await fs.readFile("demo.txt", "utf-8");
        console.log(data);
    } catch (error) {
        console.log(error);
    }
}

readFile();
```

---

## 8. Important Things to Remember

1. A callback is a function passed as an argument to another function.
2. A callback can be synchronous or asynchronous.
3. Node.js uses callbacks extensively for asynchronous operations.
4. Asynchronous callbacks allow JavaScript to continue executing other work while an operation is pending.
5. Node.js commonly follows the Error-First Callback pattern.
6. Callback Hell occurs when multiple callbacks are deeply nested.
7. Promises and async/await provide alternative ways to manage asynchronous operations.

---

## 9. Practice Questions

**Q1.** What is a callback function?

**Q2.** Are all callbacks asynchronous?

**Q3.** What is the difference between synchronous and asynchronous callbacks?

**Q4.** What is an Error-First Callback?

**Q5.** Why does `console.log("End")` execute before the callback in this example?

```ts
console.log("Start");

setTimeout(() => {
    console.log("Callback");
}, 2000);

console.log("End");
```

**Q6.** What is Callback Hell, and why is it problematic?

**Q7.** Why were Promises introduced when callbacks already existed?

