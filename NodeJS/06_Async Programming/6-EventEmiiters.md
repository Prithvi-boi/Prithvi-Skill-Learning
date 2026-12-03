# Event Emitters in Node.js

## 1. What are Event Emitters?

An **Event Emitter** is a Node.js mechanism that allows you to:

1. **Listen** for a particular event.
2. **Emit** (trigger) that event.
3. Execute the callback functions registered for that event.

Think of it like a notification system.

For example:
- A user registers → `userRegistered` event is emitted.
- A file finishes downloading → `downloadComplete` event is emitted.
- An order is placed → `orderPlaced` event is emitted.

When an event is emitted, its registered callback functions are executed.

## 2. Importing EventEmitter

Node.js provides the `EventEmitter` class through its built-in `events` module.

```ts
import { EventEmitter } from "node:events";
```

Create an instance:

```ts
const emitter = new EventEmitter();
```

## 3. Listening to an Event (`on`)

Use `.on()` to register a listener for an event.

```ts
emitter.on("greet", () => {
    console.log("Hello! Event received.");
});
```

Here:
- `"greet"` is the event name.
- The arrow function is the callback.
- `.on()` registers the callback to listen for that event.

## 4. Emitting an Event (`emit`)

Use `.emit()` to trigger an event.

```ts
emitter.emit("greet");
```

**Complete Example:**

```ts
import { EventEmitter } from "node:events";

const emitter = new EventEmitter();

// Register a listener
emitter.on("greet", () => {
    console.log("Hello! Event received.");
});

// Emit the event
emitter.emit("greet");
emitter.emit("greet");
```

**Output:**
```text
Hello! Event received.
Hello! Event received.
```

<font color="#22C55E">Important:</font> Every time you emit `"greet"`, the registered callback executes.

## 5. `.on()` vs `.once()`

Node.js provides two common methods for registering event listeners.

| Method | Behaviour |
|---|---|
| `.on()` | Executes the callback every time the event is emitted. |
| `.once()` | Executes the callback only the first time the event is emitted. |

**Example:**

```ts
emitter.on("message", () => {
    console.log("on listener executed");
});

emitter.once("message", () => {
    console.log("once listener executed");
});

emitter.emit("message");
emitter.emit("message");
```

**Output:**
```text
on listener executed
once listener executed

on listener executed
```

The `.once()` listener automatically gets removed after its first execution.

## 6. Passing Arguments with Events

You can also pass data when emitting an event.

```ts
import { EventEmitter } from "node:events";

const emitter = new EventEmitter();

emitter.on("userRegistered", (username: string) => {
    console.log(`${username} has registered!`);
});

emitter.emit("userRegistered", "Prithvi");
```

**Output:**
```text
Prithvi has registered!
```

The arguments passed to `.emit()` are received by the callback function.

## 7. Removing Event Listeners

You can remove a registered listener using `.off()`.

```ts
import { EventEmitter } from "node:events";

const emitter = new EventEmitter();

const greet = () => {
    console.log("Hello!");
};

emitter.on("greet", greet);

emitter.emit("greet"); // Hello!

emitter.off("greet", greet);

emitter.emit("greet"); // Nothing happens
```

<font color="#F59E0B">Note:</font> You need to pass the same function reference when removing a listener.


## difference between function and emiiters

| Normal Functions                                     | EventEmitter                                                |
| ---------------------------------------------------- | ----------------------------------------------------------- |
| Directly calls functions.                            | Emits events.                                               |
| Caller needs to know which functions to execute.     | Caller only needs to know which event to emit.              |
| Adding an action usually means modifying the caller. | You can add another listener without modifying the emitter. |
| Direct function invocation.                          | Event-based communication.                                  |

**One important detail:** EventEmitter listeners execute synchronously by default. It doesn't automatically make your code asynchronous.

