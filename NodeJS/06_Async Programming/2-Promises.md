# 🤝 Promises in JavaScript (Node.js)

## 1. What is a Promise?

A **Promise** is an object that represents the eventual result of an asynchronous operation.

In simple words:

When we start an asynchronous operation, we don't always get its result immediately. Instead, we receive a Promise that tells us whether the operation is still in progress, completed successfully, or failed.

### Real-life example

Imagine ordering food online.

1. You place an order.
2. The restaurant starts preparing your food.
3. Your order is being processed.
4. Eventually, your food is delivered or the order gets cancelled.

A Promise works similarly.

It represents the result that will become available in the future.

---

## 2. States of a Promise

A Promise has three possible states:

| State | Meaning |
|---|---|
| Pending | Operation is still in progress |
| Fulfilled | Operation completed successfully |
| Rejected | Operation failed |

### Promise lifecycle

```text
          ┌─────────┐
          │ Pending │
          └────┬────┘
               │
         ┌─────┴─────┐
         ↓           ↓
    ┌───────────┐ ┌──────────┐
    │ Fulfilled │ │ Rejected │
    └───────────┘ └──────────┘
```

<font color="#3B82F6">**Pending:**</font> The operation hasn't completed yet.

<font color="#22C55E">**Fulfilled:**</font> The operation completed successfully.

<font color="#EF4444">**Rejected:**</font> The operation failed.

**Important:** Once a Promise is fulfilled or rejected, its state cannot change again.

---

## 3. Creating a Promise

We create a Promise using the `Promise` constructor.

### Syntax

```ts
const promise = new Promise((resolve, reject) => {
    // Asynchronous operation
});
```

The Promise constructor accepts an executor function with two parameters:

- `resolve` → Used when the operation succeeds.
- `reject` → Used when the operation fails.

### Example 1: Resolving a Promise

```ts
const promise = new Promise((resolve, reject) => {
    resolve("Operation successful!");
});

console.log(promise);
```

**Output:**

```text
Promise { 'Operation successful!' }
```

Here, we called `resolve()`.

Therefore, the Promise moves from Pending to Fulfilled.

### Example 2: Rejecting a Promise

```ts
const promise = new Promise((resolve, reject) => {
    reject("Something went wrong!");
});

console.log(promise);
```

**Output:**

```text
Promise {
    <rejected> 'Something went wrong!'
}
```

Here, we called `reject()`.

Therefore, the Promise moves from Pending to Rejected.

---

## 4. Handling Promises using .then()

When a Promise gets fulfilled, we can use `.then()` to access its result.

### Example

```ts
const promise = new Promise((resolve, reject) => {
    resolve("Data received successfully!");
});

promise.then((result) => {
    console.log(result);
});
```

**Output:**

```text
Data received successfully!
```

### Explanation

- `resolve()` fulfills the Promise.
- `.then()` handles the fulfilled result.
- `result` receives the value passed to `resolve()`.

<font color="#22C55E">**Remember:**</font> `.then()` is used to handle a fulfilled Promise.

---

## 5. Handling Errors using .catch()

When a Promise gets rejected, we can use `.catch()` to handle the error.

### Example

```ts
const promise = new Promise((resolve, reject) => {
    reject("Something went wrong!");
});

promise.catch((error) => {
    console.log(error);
});
```

**Output:**

```text
Something went wrong!
```

### Explanation

- `reject()` rejects the Promise.
- `.catch()` handles the rejection.
- `error` receives the reason passed to `reject()`.

<font color="#EF4444">**Remember:**</font> `.catch()` is used to handle a rejected Promise.

---

## 6. Using .then() and .catch() Together

We can handle both success and failure in the same Promise chain.

### Example

```ts
const promise = new Promise((resolve, reject) => {
    const success = true;

    if (success) {
        resolve("Operation successful!");
    } else {
        reject("Operation failed!");
    }
});

promise
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    });
```

**Output:**

```text
Operation successful!
```

If `success` is false, the output will be:

```text
Operation failed!
```

---

## 7. Understanding Promises with setTimeout()

Promises become easier to understand when we use them with asynchronous operations.

### Example

```ts
const promise = new Promise((resolve, reject) => {

    setTimeout(() => {
        resolve("Data received!");
    }, 2000);

});

console.log("Request started");

promise.then((result) => {
    console.log(result);
});

console.log("Request completed");
```

**Output:**

```text
Request started
Request completed
Data received!
```

### Execution Flow

1. A Promise is created.
2. `setTimeout()` schedules a callback for 2 seconds later.
3. `"Request started"` gets printed.
4. `.then()` registers a callback to handle the Promise result.
5. `"Request completed"` gets printed.
6. After 2 seconds, `resolve()` is called.
7. The Promise becomes fulfilled.
8. The `.then()` callback executes.

<font color="#F59E0B">**Important:**</font> Creating a Promise does not automatically make an operation asynchronous. The executor function itself runs synchronously. In this example, `setTimeout()` schedules the asynchronous operation.

---

## 8. Promise Chaining

We can chain multiple `.then()` methods together.

### Example

```ts
const promise = new Promise((resolve, reject) => {
    resolve(10);
});

promise
    .then((result) => {
        console.log(result);

        return result * 2;
    })
    .then((result) => {
        console.log(result);

        return result + 5;
    })
    .then((result) => {
        console.log(result);
    });
```

**Output:**

```text
10
20
25
```

### How does chaining work?

1. First `.then()` receives `10`.
2. It returns `20`.
3. The next `.then()` receives `20`.
4. It returns `25`.
5. The final `.then()` receives `25`.

<font color="#3B82F6">**Important:**</font> Every `.then()` returns a new Promise.

This allows us to chain multiple asynchronous operations without deeply nesting callbacks.

---

## 9. Promise Methods

JavaScript provides several static Promise methods.

| Method | Purpose |
|---|---|
| `Promise.resolve()` | Creates an already-fulfilled Promise |
| `Promise.reject()` | Creates an already-rejected Promise |
| `Promise.all()` | Waits for all Promises to fulfill; rejects if any rejects |
| `Promise.allSettled()` | Waits for all Promises to settle |
| `Promise.race()` | Settles with the first Promise to settle |
| `Promise.any()` | Fulfills with the first fulfilled Promise; rejects if all reject |

### Example: Promise.resolve()

```ts
const promise = Promise.resolve("Success!");

promise.then((result) => {
    console.log(result);
});
```

### Example: Promise.reject()

```ts
const promise = Promise.reject("Failed!");

promise.catch((error) => {
    console.log(error);
});
```

We will explore `Promise.all()`, `Promise.race()` and other methods separately.

---

## 10. Important Things to Remember

1. A Promise represents the eventual result of an asynchronous operation.
2. A Promise has three states: Pending, Fulfilled and Rejected.
3. `resolve()` fulfills a Promise.
4. `reject()` rejects a Promise.
5. `.then()` handles fulfillment.
6. `.catch()` handles rejection.
7. `.then()` returns a new Promise.
8. Promises help us avoid deeply nested callbacks.
9. Promises are the foundation of async/await.
10. The Promise executor runs synchronously, but `.then()` and `.catch()` callbacks execute asynchronously as microtasks.

---

## 11. Practice Questions

**Q1.** What is a Promise, and why do we use it?

**Q2.** What are the three states of a Promise?

**Q3.** What is the difference between `resolve()` and `reject()`?

**Q4.** What is the difference between `.then()` and `.catch()`?

**Q5.** What will be the output?

```ts
const promise = new Promise((resolve, reject) => {
    resolve("Hello");
});

console.log("Start");

promise.then((result) => {
    console.log(result);
});

console.log("End");
```

**Q6.** What will be the output?

```ts
const promise = new Promise((resolve, reject) => {
    resolve(5);
});

promise
    .then((result) => result * 2)
    .then((result) => result + 10)
    .then((result) => console.log(result));
```

**Q7.** Why does `.then()` return another Promise?

