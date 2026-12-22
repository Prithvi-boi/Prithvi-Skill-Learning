
# 📂 process.cwd() in Node.js

## 1. What is `process.cwd()`?

In Node.js, `process.cwd()` is a method of the global `process` object that returns the **current working directory (CWD)** of the Node.js process.

The current working directory is the directory from which the Node.js process was launched.

### Syntax

```js
process.cwd();
```

- It does not accept any arguments.
- It returns a string containing the absolute path of the current working directory.
- It is a synchronous method.

### Example

```js
console.log(process.cwd());
```

**Output (Example):**

```text
C:\Users\Prithvi\Desktop\NodeJS
```

This means the Node.js process is currently running with `NodeJS` as its working directory.

---

## 2. Understanding the Current Working Directory

Consider the following folder structure:

```text
NodeJS/
│
├── demo/
│   ├── fileHandling.ts
│   └── app.ts
│
├── package.json
└── tsconfig.json
```

Suppose we execute the following command from the `NodeJS` directory:

```bash
npx tsx demo/fileHandling.ts
```

Inside `fileHandling.ts`, we write:

```ts
console.log(process.cwd());
```

**Output:**

```text
C:\Users\Prithvi\Desktop\NodeJS
```

Notice that the output is the `NodeJS` directory, not the `demo` directory.

### Why?

Because we launched the Node.js process from the `NodeJS` directory.

Even though the TypeScript file is inside the `demo` folder, the current working directory remains the directory from which the process was launched.

> 💡 **Important:** `process.cwd()` depends on where you launch the Node.js process, not where your JavaScript or TypeScript file is stored.

---

## 3. Using `process.cwd()` with File Handling

One of the common uses of `process.cwd()` is constructing file paths.

By default, when we provide a relative path to the `fs` module, Node.js resolves it relative to the current working directory.

### Example without `process.cwd()`

```ts
import * as fs from "node:fs";

fs.writeFileSync("demo.txt", "Hello Node.js!");
```

If the current working directory is:

```text
NodeJS/
```

The file will be created here:

```text
NodeJS/
└── demo.txt
```

It will not automatically be created inside the folder containing the TypeScript file.

### Example using `process.cwd()`

```ts
import * as fs from "node:fs";
import * as path from "node:path";

const filePath = path.join(
    process.cwd(),
    "demo.txt"
);

fs.writeFileSync(filePath, "Hello Node.js!");

console.log("File created at:", filePath);
```

Here:

1. `process.cwd()` returns the current working directory.
2. `path.join()` combines the directory path with the filename.
3. `writeFileSync()` creates the file at the resulting path.

**Result:**

```text
NodeJS/
└── demo.txt
```

> 🟢 **Note:** Using `process.cwd()` explicitly is useful when you want to construct paths relative to the directory from which your application was started.

---

## 4. Difference Between `process.cwd()` and `__dirname`

Both are used to obtain directory paths, but they refer to different locations.

### `process.cwd()`

Returns the current working directory of the Node.js process.

```js
console.log(process.cwd());
```

### `__dirname`

Returns the absolute directory path of the current JavaScript file.

```js
console.log(__dirname);
```

**Example Folder Structure:**

```text
NodeJS/
│
├── demo/
│   └── app.js
│
└── package.json
```

Suppose we execute:

```bash
node demo/app.js
```

**Output:**

```js
console.log(process.cwd());
// C:\Users\Prithvi\Desktop\NodeJS

console.log(__dirname);
// C:\Users\Prithvi\Desktop\NodeJS\demo
```

### Comparison

| `process.cwd()` | `__dirname` |
|---|---|
| Returns the current working directory. | Returns the current file's directory. |
| Depends on where the process is launched. | Depends on the location of the current file. |
| Available in CommonJS and ESM. | Available directly in CommonJS. |
| Useful for project-root-relative paths. | Useful for file-relative paths. |

> ⚠️ **Important:** `__dirname` is not directly available in native ES Modules. You can use `import.meta.url` with `fileURLToPath()` to obtain the current file's directory.

---

## 5. Using `process.cwd()` in TypeScript

You can use `process.cwd()` directly in TypeScript.

First, install Node.js type definitions if you haven't already:

```bash
npm install -D @types/node
```

### Example

```ts
import * as fs from "node:fs";
import * as path from "node:path";

const currentDirectory: string = process.cwd();

console.log("Current Directory:", currentDirectory);

const filePath: string = path.join(
    currentDirectory,
    "output.txt"
);

fs.writeFileSync(filePath, "Created using TypeScript!");

console.log("File created successfully!");
```

Here:

- `currentDirectory` stores the current working directory.
- `filePath` stores the complete file path.
- `writeFileSync()` creates the file at that location.

---

## 6. Does `process.cwd()` Change?

Yes. The current working directory can be changed while the Node.js process is running using `process.chdir()`.

### Syntax

```js
process.chdir(path);
```

### Example

```js
console.log("Before:", process.cwd());

process.chdir("./demo");

console.log("After:", process.cwd());
```

**Example Output:**

```text
Before: C:\Users\Prithvi\Desktop\NodeJS

After: C:\Users\Prithvi\Desktop\NodeJS\demo
```

Now, relative file paths will be resolved from the `demo` directory.

> ⚠️ **Warning:** `process.chdir()` changes the working directory for the entire Node.js process. Avoid changing it unexpectedly in server applications.

---