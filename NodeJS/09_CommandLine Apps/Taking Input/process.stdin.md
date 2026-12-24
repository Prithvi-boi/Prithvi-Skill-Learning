
# ⌨️ process.stdin in Node.js

## 1. What is process.stdin?

`process.stdin` stands for **Standard Input**.

It is a built-in readable stream in Node.js that allows an application to receive input from the user, usually through the terminal.

**Syntax:**

```js
process.stdin
```

## 2. Reading User Input

We can use the `data` event to listen for input from the terminal.

```js
process.stdin.on('data', (data) => {
    console.log(`You entered: ${data}`);
});
```

**Output:**

```text
Hello Node.js
You entered: Hello Node.js
```

- `process.stdin` receives input.
- `.on('data')` listens for incoming data.
- `data` contains the received input as a Buffer by default.

## 3. Converting Buffer into String

By default, input is received as a Buffer. We can convert it into a string using `.toString()`.

```js
process.stdin.on('data', (data) => {
    const input = data.toString().trim();

    console.log(`You entered: ${input}`);
});
```

Alternatively, use `setEncoding()`:

```js
process.stdin.setEncoding('utf8');

process.stdin.on('data', (data) => {
    console.log(data.trim());
});
```

## 4. Important Methods and Events

| Method / Event | Description |
|---|---|
| `process.stdin` | Accesses standard input |
| `.on('data')` | Listens for incoming input |
| `.on('end')` | Executes when input ends |
| `.pause()` | Temporarily stops reading input |
| `.resume()` | Resumes reading input |
| `.setEncoding()` | Sets the input encoding |

## 5. Practical Example

```js
process.stdin.setEncoding('utf8');

console.log("Enter your name:");

process.stdin.on('data', (data) => {
    const name = data.trim();

    console.log(`Welcome, ${name}!`);

    process.stdin.pause();
});
```

**Output:**

```text
Enter your name:
Prithvi
Welcome, Prithvi!
```

## 6. Standard Streams in Node.js

Node.js provides three standard streams:

| Stream | Purpose |
|---|---|
| `process.stdin` | Reads input |
| `process.stdout` | Displays normal output |
| `process.stderr` | Displays error output |

**Remember:**
- `stdin` → Standard Input
- `stdout` → Standard Output
- `stderr` → Standard Error

These streams are commonly used when building Command Line Applications (CLI).