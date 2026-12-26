# Why Do We Use Exit Codes in Node.js?

An **exit code** is a numeric value returned by a Node.js process to the operating system when the program finishes.

It tells the operating system or another program whether the application completed successfully or encountered a problem.

## 1. Why Do We Need Exit Codes?

Imagine you have a Node.js application that processes student records.

Another program runs your application and needs to know whether the processing was successful.

How will it know?

This is where exit codes help.

- If the exit code is `0`, the application completed successfully.
- If the exit code is non-zero, the application indicates that something went wrong.

This allows other programs, shell scripts and automated workflows to check the result without manually reading the terminal output.

## 2. Why Do We Set the Exit Code to `1` When an Error Occurs?

Consider this example:

```js
console.error("Database connection failed!");
process.exitCode = 1;
```

Here:

1. `console.error()` displays the error message in the terminal.
2. `process.exitCode = 1` tells the operating system that the application failed.

**Important:** Displaying an error message does not automatically set the exit code to `1`. We set it explicitly when we want to report an unsuccessful execution.

## 3. Understanding Exit Codes

| Exit Code | Meaning |
|---|---|
| `0` | Program executed successfully |
| `1` | General failure |
| Other non-zero values | Other types of failure or unsuccessful conditions |

`1` is commonly used for general errors, but developers can use other non-zero codes to represent different failure conditions.

## 4. Real-World Example

Suppose we create a program that divides two numbers.

```js
function divide(a, b) {
    if (b === 0) {
        console.error("Cannot divide by zero!");
        process.exitCode = 1;
        return;
    }

    console.log("Result:", a / b);
}

divide(10, 0);
```

**Output:**

```text
Cannot divide by zero!
```

The program finishes with exit code `1` because the requested operation failed.

## 5. Where Are Exit Codes Useful?

- **Shell Scripts:** To check whether a command succeeded before executing the next command.
- **Automation:** To determine whether an automated task completed successfully.
- **CI/CD Pipelines:** To identify failed builds or tests.
- **Other Programs:** To check whether a child process executed successfully.

## 6. Important Difference

| `process.exit()` | `process.exitCode` |
|---|---|
| Immediately terminates the process | Sets the exit code for when the process exits naturally |
| Can interrupt pending operations | Allows pending operations to finish |
| Used when immediate termination is necessary | Preferred for normal error handling |

**In short:** An exit code is a way for your Node.js application to communicate its final execution status to the operating system and other programs. We commonly use `0` for success and `1` for failure.

# Exiting & Exit Codes in Node.js

When a Node.js process finishes, it returns a numeric **exit code** to the operating system. This code indicates whether the program completed successfully or encountered an error.

## 1. Understanding Exit Codes

| Exit Code | Meaning |
|---|---|
| `0` | Successful execution |
| Non-zero (`1`, `2`, etc.) | Error or unsuccessful execution |

**Example:**

```js
console.log("Program executed successfully!");
```

If the program finishes normally, Node.js automatically exits with code `0`.

## 2. `process.exit()`

The `process.exit()` method immediately terminates the Node.js process with the specified exit code.

**Syntax:**

```js
process.exit(code);
```

**Example:**

```js
console.log("Starting application...");

process.exit(1);

console.log("This will never execute!");
```

Here, `process.exit(1)` immediately terminates the program and returns exit code `1`.

## 3. `process.exitCode`

The `process.exitCode` property sets the exit code that Node.js will use when the process exits naturally.

**Example:**

```js
console.log("Starting application...");

process.exitCode = 1;

console.log("Application finished!");
```

The program continues executing normally and exits with code `1` after its remaining work is complete.

## 4. `process.exit()` vs `process.exitCode`

| `process.exit()` | `process.exitCode` |
|---|---|
| Immediately terminates the process | Sets the exit code for natural termination |
| Can interrupt pending asynchronous operations | Allows pending operations to finish |
| Used when immediate termination is necessary | Preferred for normal error handling |

<text color="success" weight="semibold">Best Practice:</text> Prefer `process.exitCode` in most situations because `process.exit()` can terminate the process before pending operations, such as writing output, finish.

## 5. Practical Example

```js
function divide(a, b) {
    if (b === 0) {
        console.error("Error: Cannot divide by zero!");
        process.exitCode = 1;
        return;
    }

    console.log("Result:", a / b);
}

divide(10, 0);
```

Output:

```text
Error: Cannot divide by zero!
```

The program finishes with exit code `1` because division by zero was encountered.

## 6. Checking Exit Codes in Terminal

After running a Node.js program, we can check its exit code.

**Git Bash:**

```bash
node app.js
echo $?
```

**Windows PowerShell:**

```powershell
node app.js
$LASTEXITCODE
```

These commands display the exit code of the previously executed process.

## 7. Important Points

- Exit code `0` indicates success.
- Non-zero exit codes indicate failure or an unsuccessful execution.
- `process.exit(code)` immediately terminates the process.
- `process.exitCode = code` sets the exit code without immediately terminating the process.
- Node.js automatically exits with code `0` when it finishes successfully, unless another exit code has been set.

**In short:** Exit codes help the operating system, shell scripts, and other programs understand whether a Node.js application completed successfully or failed.