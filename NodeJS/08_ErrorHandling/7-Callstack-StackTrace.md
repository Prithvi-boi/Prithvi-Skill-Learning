# Call Stack & Stack Trace in Node.js

## 1. What is a Call Stack?

A **Call Stack** is a mechanism used by JavaScript to keep track of function calls during program execution.

It follows the **LIFO (Last In, First Out)** principle.

This means:
- The last function added to the stack is the first one to finish.
- When a function is called, it is pushed onto the stack.
- When a function finishes, it is popped from the stack.

### Example

```js
function first() {
    second();
}

function second() {
    third();
}

function third() {
    console.log("Hello World!");
}

first();
```

**Execution order:**

1. `first()` is pushed onto the stack.
2. `second()` is pushed onto the stack.
3. `third()` is pushed onto the stack.
4. `third()` finishes and is removed.
5. `second()` finishes and is removed.
6. `first()` finishes and is removed.

---

## 2. What is a Stack Trace?

A **Stack Trace** is a report that shows the sequence of function calls that led to an error.

It helps developers identify:
- Where the error occurred.
- Which function caused the error.
- Which functions called that function.
- How the program reached the error.

### Example

```js
function first() {
    second();
}

function second() {
    third();
}

function third() {
    throw new Error("Something went wrong!");
}

first();
```

**Output (simplified):**

```text
Error: Something went wrong!
    at third (index.js:10:11)
    at second (index.js:6:5)
    at first (index.js:2:5)
    at Object.<anonymous> (index.js:13:1)
```

**Explanation:**

| Stack Trace | Meaning |
|---|---|
| `at third` | Error occurred inside `third()`. |
| `at second` | `second()` called `third()`. |
| `at first` | `first()` called `second()`. |
| `Object.<anonymous>` | Initial function call was made from the main script. |

### Accessing Stack Trace

JavaScript Error objects provide a property called `stack`.

```js
try {
    throw new Error("Something went wrong!");
} catch (error) {
    console.log(error.message);
    console.log(error.stack);
}
```

| Property | Description |
|---|---|
| `error.message` | Provides the error description. |
| `error.stack` | Provides the stack trace. |

---

## 3. Difference Between Call Stack and Stack Trace

| Call Stack | Stack Trace |
|---|---|
| Tracks currently executing functions. | Shows the sequence of function calls. |
| Used during program execution. | Commonly used for debugging. |
| Functions are pushed and popped. | Helps identify where an error occurred. |
| Follows LIFO. | Represents the calling history. |

---

## 4. Stack Option in Debugging Mode (VS Code)

The **CALL STACK** section in VS Code's debugging panel shows the functions that were called before the debugger reached the current execution point.

It helps us understand how the program reached a particular line of code.

### Example

```js
function first() {
    second();
}

function second() {
    third();
}

function third() {
    let result = 10 / 0;
    console.log(result);
}

first();
```

Suppose you put a breakpoint inside `third()` and start debugging.

The CALL STACK section will show something similar to:

```text
CALL STACK

third          index.js
second         index.js
first          index.js
<anonymous>    index.js
```

### What can we do with the CALL STACK?

1. **View function calls:** See which functions are currently active.
2. **Navigate between functions:** Click a stack frame to inspect its execution context.
3. **Inspect variables:** View local variables and values for the selected frame.
4. **Understand execution flow:** Find out which function called the current function.

### Important Terms

| Term | Meaning |
|---|---|
| Stack Frame | Information about a particular function call. |
| Top Frame | The currently executing function. |
| Caller | The function that called another function. |
| Breakpoint | A point where execution pauses during debugging. |
| Call Stack | The list of active function calls. |

> 🟨 **Important:** Clicking a stack frame lets you inspect that function's context. It does not execute the function again.

---

## 5. Stack Overflow

A **Stack Overflow** occurs when the call stack exceeds its available capacity.

One common reason is infinite recursion, where a function keeps calling itself without a proper stopping condition.

### Example

```js
function test() {
    test();
}

test();
```

**Output:**

```text
RangeError: Maximum call stack size exceeded
```

**Explanation:**

1. `test()` calls itself.
2. Another function call is added to the call stack.
3. This continues repeatedly.
4. The call stack reaches its limit.
5. JavaScript throws a `RangeError`.

---

## 6. Quick Revision

| Concept | Description |
|---|---|
| Call Stack | Tracks currently executing function calls. |
| Stack Trace | Shows the sequence of calls leading to an error. |
| Stack Frame | Represents an individual function call. |
| LIFO | Last In, First Out. |
| `error.stack` | Provides stack trace information. |
| Breakpoint | Pauses execution for debugging. |
| Stack Overflow | Occurs when the call stack exceeds its capacity. |

> 🟩 **Remember:** Call Stack helps us understand the current execution flow, Stack Trace helps us debug errors, and the CALL STACK panel in VS Code helps us inspect active function calls while debugging.