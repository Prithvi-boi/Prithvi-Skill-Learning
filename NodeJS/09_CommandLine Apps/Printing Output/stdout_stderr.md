# 🖥️ process.stdout and process.stderr in Node.js

## 1. What is process.stdout?

`process.stdout` stands for **Standard Output**.

It is a built-in writable stream in Node.js used to display normal output in the terminal.

We can write data to it using the `.write()` method.

**Syntax:**

```js
process.stdout.write("Hello Node.js");
```

**Output:**
```text
Hello Node.js
```

### Example

```js
process.stdout.write("Welcome to Node.js\n");
process.stdout.write("Learning Command Line Apps");
```

**Output:**
```text
Welcome to Node.js
Learning Command Line Apps
```

> 💡 Unlike `console.log()`, `process.stdout.write()` does not automatically add a newline.

---

## 2. What is process.stderr?

`process.stderr` stands for **Standard Error**.

It is a built-in writable stream used to display error messages and diagnostic information in the terminal.

**Syntax:**

```js
process.stderr.write("Something went wrong!\n");
```

**Output:**
```text
Something went wrong!
```

### Example

```js
console.log("Application started");

process.stderr.write("Error: Database connection failed!\n");
```

Here:
- `console.log()` writes normal output to stdout.
- `process.stderr.write()` writes error information to stderr.

---

## 3. Difference Between stdout and stderr

| Feature | stdout | stderr |
|---|---|---|
| Full form | Standard Output | Standard Error |
| Purpose | Normal output | Error messages |
| Stream type | Writable | Writable |
| Default destination | Terminal | Terminal |
| File descriptor | 1 | 2 |
| Method | `.write()` | `.write()` |

Both streams can display text in the terminal, but they serve different purposes.

---

## 4. Redirecting Output

One advantage of having separate streams is that we can redirect normal output and errors independently.

### Redirect stdout

```bash
node app.js > output.txt
```

This saves normal output into `output.txt`.

### Redirect stderr

```bash
node app.js 2> errors.txt
```

This saves error output into `errors.txt`.

### Redirect Both

```bash
node app.js > output.txt 2> errors.txt
```

This saves normal output and errors into separate files.

---

## 5. Important Points

- `process.stdout` and `process.stderr` are writable streams.
- Both use `.write()` to send data.
- `stdout` is used for normal application output.
- `stderr` is used for error messages.
- `stdout` uses file descriptor `1`.
- `stderr` uses file descriptor `2`.
- Neither `.write()` automatically adds a newline.

**Remember:**

- `stdin` → Reads input.
- `stdout` → Writes normal output.
- `stderr` → Writes error output.

These streams are essential when building Command Line Applications (CLI) in Node.js.

## 6. Why Do We Need stdout and stderr?

We use separate output streams to **distinguish normal application output from error messages**.

This is especially useful in CLI applications because we can:

1. **Separate outputs:** Keep normal results and errors separate.
2. **Debugging:** Identify errors more easily.
3. **Redirect outputs:** Save normal output and errors into different files.
4. **Automation:** Allow other programs or scripts to process normal output without mixing it with error messages.

### Example

```js
process.stdout.write("Application started\n");
process.stderr.write("Error: Database connection failed!\n");
```

Here, normal information goes to `stdout`, while error information goes to `stderr`.

**Remember:** They help us manage, identify and redirect different types of output independently.