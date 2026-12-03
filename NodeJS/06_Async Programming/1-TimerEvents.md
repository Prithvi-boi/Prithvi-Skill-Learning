# ⏱️ Timers in Node.js

Node.js provides three important timer functions:

1. `setTimeout()`
2. `setInterval()`
3. `setImmediate()`

Although all three execute callbacks after scheduling them, they behave differently and are associated with different parts of the Node.js Event Loop.

---

## 1. setTimeout()

`setTimeout()` executes a callback **once after a specified minimum delay**.

### Syntax

```ts
setTimeout(callback, delay);
```

- `callback` → Function to execute.
- `delay` → Minimum delay in milliseconds.

### Example

```ts
setTimeout(() => {
    console.log("Executed after 2 seconds");
}, 2000);
```

### Important points

- Executes only once.
- The delay is specified in milliseconds.
- The callback is not guaranteed to execute at the exact specified time.
- Execution can be delayed if the Event Loop is busy.

**Remember:** `setTimeout()` means execute after at least the specified delay, when the Event Loop gets an opportunity.

---

## 2. setInterval()

`setInterval()` repeatedly executes a callback after a specified time interval.

### Syntax

```ts
setInterval(callback, delay);
```

### Example

```ts
setInterval(() => {
    console.log("Executed every 2 seconds");
}, 2000);
```

Output:

```text
Executed every 2 seconds
Executed every 2 seconds
Executed every 2 seconds
...
```

### Important points

- Executes repeatedly.
- The delay is specified in milliseconds.
- Continues running until explicitly stopped.
- Actual execution can be delayed by Event Loop activity.

### Stopping setInterval()

We use `clearInterval()` to stop an interval.

```ts
const timer = setInterval(() => {
    console.log("Running...");
}, 1000);

setTimeout(() => {
    clearInterval(timer);
    console.log("Interval stopped");
}, 5000);
```

**Remember:** `setInterval()` keeps scheduling repeated executions until it is cleared.

---

## 3. setImmediate()

`setImmediate()` schedules a callback to execute during the **Check Phase** of the Node.js Event Loop.

### Syntax

```ts
setImmediate(callback);
```

### Example

```ts
setImmediate(() => {
    console.log("Executed in Check Phase");
});
```

### Important points

- Executes once.
- Does not accept a delay parameter.
- Its callback is executed in the Check Phase.
- It is particularly useful when you want to execute something after the current I/O processing cycle.

**Remember:** `setImmediate()` schedules a callback for the Check Phase.

---

# 4. Understanding the Event Loop

To understand the difference between these functions, we first need to understand the Node.js Event Loop.

The Event Loop has several phases:

| Phase | Responsibility |
|---|---|
| Timers | Executes eligible `setTimeout()` and `setInterval()` callbacks |
| Pending Callbacks | Executes certain system-level callbacks deferred from previous operations |
| Idle, Prepare | Internal Node.js operations |
| Poll | Retrieves and processes I/O events and their callbacks |
| Check | Executes `setImmediate()` callbacks |
| Close Callbacks | Executes certain close event callbacks |

### Simplified Event Loop Flow

```text
       ┌──────────────────────┐
       │       Timers         │
       │ setTimeout /         │
       │ setInterval          │
       └──────────┬───────────┘
                  ↓
       ┌──────────────────────┐
       │  Pending Callbacks   │
       └──────────┬───────────┘
                  ↓
       ┌──────────────────────┐
       │     Idle / Prepare   │
       └──────────┬───────────┘
                  ↓
       ┌──────────────────────┐
       │        Poll          │
       │     I/O Callbacks    │
       └──────────┬───────────┘
                  ↓
       ┌──────────────────────┐
       │        Check         │
       │    setImmediate()    │
       └──────────┬───────────┘
                  ↓
       ┌──────────────────────┐
       │   Close Callbacks    │
       └──────────┬───────────┘
                  │
                  └──────→ Repeat
```

**Important:** This is a simplified representation. The Poll phase can wait for I/O, and the Event Loop does not necessarily execute every phase callback on every iteration.

---

# 5. setTimeout() vs setImmediate()

This is one of the most interesting differences in Node.js.

Consider this example:

```ts
setTimeout(() => {
    console.log("Timeout");
}, 0);

setImmediate(() => {
    console.log("Immediate");
});
```

You might expect:

```text
Timeout
Immediate
```

Because the Timers phase comes before the Check phase.

But the actual output can be:

```text
Immediate
Timeout
```

Or:

```text
Timeout
Immediate
```

**Why does this happen?**

### Reason: It depends on when the Event Loop starts processing.

When you execute the code above directly inside your main module:

1. `setTimeout()` schedules a timer.
2. `setImmediate()` schedules a callback for the Check phase.
3. Node.js enters the Event Loop.
4. Depending on the timing and when the timer becomes eligible, either callback may execute first.

A `setTimeout(fn, 0)` is not an immediate timer. Node.js applies a minimum timer delay (currently 1 ms for a delay of 0).

Therefore, there is no guaranteed execution order between these two callbacks when scheduled from the main module.

---

# 6. Why does setImmediate() execute first inside I/O callbacks?

Now consider this example:

```ts
import fs from "node:fs";

fs.readFile("demo.txt", () => {

    setTimeout(() => {
        console.log("Timeout");
    }, 0);

    setImmediate(() => {
        console.log("Immediate");
    });

});
```

**Expected output:**

```text
Immediate
Timeout
```

Why?

Let's understand the execution flow.

### Step 1: File I/O operation

`fs.readFile()` performs an asynchronous file-reading operation.

When the operation completes, its callback is executed during the Poll phase.

### Step 2: Scheduling callbacks

Inside the I/O callback, we schedule:

```ts
setTimeout(() => {
    console.log("Timeout");
}, 0);

setImmediate(() => {
    console.log("Immediate");
});
```

At this point:

- `setTimeout()` schedules a timer callback.
- `setImmediate()` schedules a callback for the Check phase.

### Step 3: Event Loop moves to Check Phase

After processing the I/O callback in Poll, Node.js proceeds to the Check phase.

The `setImmediate()` callback is already scheduled.

Therefore:

```text
Immediate
```

gets printed first.

### Step 4: Timers Phase

The Event Loop subsequently processes the timer when it becomes eligible.

Therefore:

```text
Timeout
```

gets printed afterward.

**The important concept:**

When both functions are scheduled inside an I/O callback, `setImmediate()` is guaranteed to execute before the `setTimeout()` callback (with a 0 ms delay).

# 7. Clearing setTimeout() and setImmediate()

Just like intervals, these timers can also be cancelled.

### clearTimeout()

```ts
const timer = setTimeout(() => {
    console.log("Hello");
}, 3000);

clearTimeout(timer);
```

### clearImmediate()

```ts
const immediate = setImmediate(() => {
    console.log("Hello");
});

clearImmediate(immediate);
```

---
