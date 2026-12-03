# ⚡ process.nextTick() in Node.js

## 1. What is process.nextTick()?

`process.nextTick()` is a Node.js method that schedules a callback to execute **immediately after the current JavaScript operation completes, before the Event Loop continues to its next phase.**

In simple words:

It tells Node.js to execute a callback as soon as the current synchronous code finishes.

### Syntax

```ts
process.nextTick(callback);
```

- `process` → A global Node.js object.
- `nextTick()` → Schedules a callback.
- `callback` → Function to execute after the current operation.

---

## 2. Basic Example

```ts
console.log("Start");

process.nextTick(() => {
    console.log("Next Tick");
});

console.log("End");
```

**Output:**

```text
Start
End
Next Tick
```

### Explanation

1. `"Start"` executes synchronously.
2. `process.nextTick()` schedules its callback.
3. `"End"` executes synchronously.
4. The synchronous JavaScript operation finishes.
5. Node.js executes the nextTick callback.

<font color="#22C55E">**Remember:**</font> `process.nextTick()` does not execute its callback immediately. It schedules the callback to run after the current operation finishes.

---

## 3. process.nextTick() vs setTimeout()

Let's compare these two.

```ts
console.log("Start");

setTimeout(() => {
    console.log("Timeout");
}, 0);

process.nextTick(() => {
    console.log("Next Tick");
});

console.log("End");
```

**Output:**

```text
Start
End
Next Tick
Timeout
```

### Why?

- Synchronous code executes first.
- The nextTick callback executes after the current operation.
- The timer callback executes when its timer becomes eligible in the Event Loop.

<font color="#F59E0B">**Important:**</font> `process.nextTick()` callbacks generally execute before the Event Loop proceeds to timer and other phase callbacks.

---

## 4. process.nextTick() vs setImmediate()

These two methods are different.

| Feature | process.nextTick() | setImmediate() |
|---|---|---|
| Purpose | Schedules a nextTick callback | Schedules a Check phase callback |
| Execution | After current operation | Check phase |
| Event Loop phase | Not an Event Loop phase | Check phase |
| Priority | Before Event Loop phase callbacks | During Check phase |

### Example

```ts
console.log("Start");

setImmediate(() => {
    console.log("Immediate");
});

process.nextTick(() => {
    console.log("Next Tick");
});

console.log("End");
```

**Output:**

```text
Start
End
Next Tick
Immediate
```

Why?

`process.nextTick()` callbacks are processed before Node.js proceeds to the next Event Loop phase, where `setImmediate()` executes.

---

## 5. process.nextTick() vs Promise.then()

Both schedule callbacks that execute asynchronously after the current synchronous code.

However, they use different queues.

### Example

```ts
console.log("Start");

Promise.resolve().then(() => {
    console.log("Promise");
});

process.nextTick(() => {
    console.log("Next Tick");
});

console.log("End");
```

**Typical Node.js CommonJS output:**

```text
Start
End
Next Tick
Promise
```

### Why?

Node.js processes the nextTick queue before the Promise microtask queue at the relevant checkpoints.

<font color="#A78BFA">**Important:**</font> Promise `.then()` callbacks are microtasks. `process.nextTick()` callbacks use a separate Node.js queue.

---

## 6. Can process.nextTick() cause problems?

Yes!

If you continuously schedule more nextTick callbacks, Node.js may never get an opportunity to continue processing the Event Loop.

### Example

```ts
function repeat() {
    process.nextTick(() => {
        console.log("Next Tick");

        repeat();
    });
}

repeat();

setTimeout(() => {
    console.log("Timeout");
}, 0);
```

The nextTick callbacks keep scheduling more nextTick callbacks.

As a result, the timer may never get an opportunity to execute.

This is called **Starvation of the Event Loop**.

<font color="#EF4444">**Warning:**</font> Avoid recursively scheduling unlimited `process.nextTick()` callbacks.

---

## 7. Important Things to Remember

1. `process.nextTick()` is a Node.js-specific API.
2. It schedules a callback after the current JavaScript operation completes.
3. It does not belong to any Event Loop phase.
4. Its callbacks are processed before the Event Loop proceeds to its next phase.
5. It generally executes before Promise `.then()` callbacks at Node.js scheduling checkpoints.
6. `setImmediate()` executes during the Check phase.
7. Excessive nextTick callbacks can starve the Event Loop.

---