# `process.argv` in Node.js

**`process.argv`** is an array that stores the command-line arguments passed when running a Node.js program.

It allows us to accept input directly from the terminal without using packages like `prompts` or `inquirer`.

## 1. Understanding `process.argv`

It contains three or more elements:

| Index | Description |
|---|---|
| `process.argv[0]` | Path to the Node.js executable |
| `process.argv[1]` | Path to the JavaScript file being executed |
| `process.argv[2]` onwards | Arguments provided by the user |

## 2. Basic Example

Suppose we have a file named `app.js`:

```js
console.log(process.argv);
```

Run it from the terminal:

```bash
node app.js Prithvi 21
```

**Output (simplified):**

```js
[
  'C:\\Program Files\\nodejs\\node.exe',
  'C:\\project\\app.js',
  'Prithvi',
  '21'
]
```

Notice that `Prithvi` and `21` are the arguments provided by the user.

## 3. Accessing Arguments

We can access individual arguments using their array indexes.

```js
const name = process.argv[2];
const age = process.argv[3];

console.log(`Name: ${name}`);
console.log(`Age: ${age}`);
```

Run:

```bash
node app.js Prithvi 21
```

Output:

```text
Name: Prithvi
Age: 21
```

## 4. Using `slice()`

Usually, we don't need the first two elements because they contain the Node.js executable path and script path.

We can use `slice(2)` to get only the user-provided arguments.

```js
const args = process.argv.slice(2);

console.log(args);
```

Run:

```bash
node app.js add 10 20
```

Output:

```js
[ 'add', '10', '20' ]
```

## 5. Important Points

- `process.argv` is an array.
- Arguments are received as **strings**, even if they look like numbers.
- `process.argv[2]` is the first user-provided argument.
- `slice(2)` extracts all user-provided arguments.
- It is a basic, low-level way to handle command-line input without external packages.

**Note:** For more advanced CLI applications, packages like `yargs` and `commander` provide easier argument parsing and option handling.