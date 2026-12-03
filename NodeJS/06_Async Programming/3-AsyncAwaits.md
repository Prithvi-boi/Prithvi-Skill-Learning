# ⚡ Async & Await in Node.js

## 1. What is Async/Await?

`async` and `await` are JavaScript keywords used to handle asynchronous operations.

They provide a cleaner and more readable way to work with Promises without chaining multiple `.then()` methods.

<font color="#3B82F6">**async:**</font> Declares an asynchronous function.

<font color="#A78BFA">**await:**</font> Pauses the execution of an async function until a Promise settles.

---

## 2. async Keyword

An `async` function always returns a Promise.

### Example 1: Basic Async Function

```ts
async function greet() {
    return "Hello World";
}

console.log(greet());
```

**Output:**

```text
Promise { 'Hello World' }
```

Why?

Because an async function automatically wraps its returned value inside a Promise.

### Example 2: Using .then()

```ts
async function greet() {
    return "Hello World";
}

greet().then((result) => {
    console.log(result);
});
```

**Output:**

```text
Hello World
```

Even though we returned a normal string, the async function returned a Promise fulfilled with that string.

### Important Points

- Every async function returns a Promise.
- Returning a normal value fulfills the Promise with that value.
- Throwing an error rejects the Promise.

---

## 3. await Keyword

`await` is used inside async functions to wait for a Promise to settle.

When the Promise fulfills, `await` returns its fulfillment value.

When the Promise rejects, `await` throws the rejection reason.

### Example 1: Without Await

```ts
function getData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data received");
        }, 2000);
    });
}

async function main() {
    const result = getData();

    console.log(result);
}

main();
```

**Output:**

```text
Promise { <pending> }
```

Why?

Because `getData()` returns a Promise, and we are storing that Promise directly in `result`.

### Example 2: With Await

```ts
function getData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data received");
        }, 2000);
    });
}

async function main() {
    const result = await getData();

    console.log(result);
}

main();
```

**Output (after approximately 2 seconds):**

```text
Data received
```

Why?

1. `getData()` returns a Promise.
2. `await` suspends the execution of `main()`.
3. The Promise gets fulfilled after 2 seconds.
4. `await` extracts the fulfilled value.
5. Execution continues and prints the result.

<font color="#22C55E">**Remember:**</font> `await` pauses the async function, not the entire Node.js Event Loop.

---

## 4. How Does Await Work Internally?

Consider this example:

```ts
async function main() {
    console.log("Start");

    await new Promise((resolve) => {
        setTimeout(resolve, 2000);
    });

    console.log("End");
}

main();

console.log("Outside");
```

**Output:**

```text
Start
Outside
End
```

### Execution Flow

1. `main()` gets called.
2. `"Start"` executes synchronously.
3. The Promise is created.
4. `await` suspends the execution of `main()`.
5. `main()` returns a pending Promise to its caller.
6. `"Outside"` executes.
7. After 2 seconds, the timer resolves the Promise.
8. The continuation of `main()` executes.
9. `"End"` gets printed.

<font color="#F59E0B">**Important:**</font> Code before the first `await` executes synchronously. Code after `await` resumes asynchronously when the awaited Promise settles.

---

## 5. Error Handling with try...catch

When a Promise rejects, `await` throws the rejection reason.

We can handle this using `try...catch`.

### Example

```ts
function getData() {
    return new Promise((resolve, reject) => {
        reject("Something went wrong!");
    });
}

async function main() {
    try {
        const result = await getData();

        console.log(result);
    } catch (error) {
        console.log(error);
    }
}

main();
```

**Output:**

```text
Something went wrong!
```

### Why use try...catch?

- `try` contains code that might throw an error.
- `catch` handles the error if one occurs.
- It prevents an unhandled rejection when the error is properly caught.

---

## 6. Multiple Await Statements

You can use multiple `await` statements inside an async function.

### Example

```ts
function task1() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Task 1 completed");
        }, 2000);
    });
}

function task2() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Task 2 completed");
        }, 2000);
    });
}

async function main() {
    const result1 = await task1();
    console.log(result1);

    const result2 = await task2();
    console.log(result2);
}

main();
```

**Output:**

```text
Task 1 completed
Task 2 completed
```

Total execution time: Approximately 4 seconds.

<font color="#F59E0B">**Why 4 seconds?**</font>

Because the second task starts only after the first task finishes.

This is called sequential execution.

---

## 7. Parallel Execution with Promise.all()

If multiple asynchronous operations are independent, we can execute them concurrently using `Promise.all()`.

### Example

```ts
async function main() {
    const [result1, result2] = await Promise.all([
        task1(),
        task2()
    ]);

    console.log(result1);
    console.log(result2);
}

main();
```

**Output:**

```text
Task 1 completed
Task 2 completed
```

Total execution time: Approximately 2 seconds.

### Difference

| Sequential | Parallel (Concurrent) |
|---|---|
| Uses multiple await statements | Uses Promise.all() |
| Waits for each operation before starting the next | Starts all operations without waiting for each individually |
| Approximately 4 seconds | Approximately 2 seconds |

<font color="#22C55E">**Remember:**</font> Use sequential awaits when operations depend on each other. Use `Promise.all()` when operations are independent.

---

## 8. Async/Await with Node.js File Handling

We can use async/await with Node.js asynchronous APIs.

For example, the `fs/promises` module provides Promise-based file operations.

### Example: Reading a File

```ts
import fs from "node:fs/promises";

async function readFile() {
    try {
        const data = await fs.readFile("demo.txt", "utf-8");

        console.log(data);
    } catch (error) {
        console.log("Error reading file:", error);
    }
}

readFile();
```

### Explanation

1. `fs.readFile()` returns a Promise.
2. `await` waits for the file-reading operation.
3. Once fulfilled, the file content is returned.
4. If an error occurs, the catch block handles it.

---

## 9. Important Things to Remember

1. An `async` function always returns a Promise.
2. `await` can be used inside async functions.
3. `await` suspends the current async function, not the entire Event Loop.
4. Code before the first `await` executes synchronously.
5. After the Promise settles, execution resumes.
6. Rejected Promises throw errors when awaited.
7. Use `try...catch` to handle errors.
8. Use `Promise.all()` for independent asynchronous operations.
9. Sequential awaits can increase total execution time when operations are independent.

---