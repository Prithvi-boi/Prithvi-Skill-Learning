
# 📂 Path Module in Node.js

## 1. What is the `path` Module?

The **`path` module** is a built-in Node.js module used to work with file and directory paths.

It provides methods to create, manipulate, resolve, and extract information from file paths.

Different operating systems use different path separators:

- **Windows:** Uses backslashes (`\`).
- **Linux / macOS:** Uses forward slashes (`/`).

The `path` module handles these differences automatically, making our application more portable across operating systems.

> 🟢 **Important:** The `path` module is built into Node.js. You don't need to install any external package to use it.

---

## 2. Importing the `path` Module

We can import the `path` module using CommonJS or ES Modules.

### CommonJS

```js
const path = require("node:path");
```

### ES Modules

```js
import * as path from "node:path";
```

### TypeScript

```ts
import * as path from "node:path";
```

---

## 3. Important Methods of the `path` Module

### A. `path.join()`

The `join()` method joins multiple path segments into a single path.

**Syntax:**

```js
path.join([...paths]);
```

**Example:**

```js
import * as path from "node:path";

const filePath = path.join("folder", "demo", "file.txt");

console.log(filePath);
```

**Output on Windows:**

```text
folder\demo\file.txt
```

**Output on Linux / macOS:**

```text
folder/demo/file.txt
```

You can also use `join()` with `process.cwd()`:

```js
const filePath = path.join(process.cwd(), "demo", "file.txt");

console.log(filePath);
```

This creates a path relative to the current working directory.

> 💡 **Note:** `path.join()` normalizes the resulting path by resolving unnecessary `.` and `..` segments.

---

### B. `path.resolve()`

The `resolve()` method converts a sequence of path segments into an absolute path.

**Syntax:**

```js
path.resolve([...paths]);
```

**Example:**

```js
const filePath = path.resolve("demo", "file.txt");

console.log(filePath);
```

**Example Output:**

```text
C:\Users\Prithvi\NodeJS\demo\file.txt
```

The method starts resolving from the rightmost segment and works towards the left until it constructs an absolute path.

If no absolute path is provided, it uses the current working directory.

**Example with `..`:**

```js
const filePath = path.resolve("demo", "..", "file.txt");

console.log(filePath);
```

Here, `..` moves one directory backwards.

> 🟡 **Difference:** `join()` joins and normalizes paths, whereas `resolve()` produces an absolute path.

---

### C. `path.basename()`

The `basename()` method returns the last portion of a path, usually the filename.

**Example:**

```js
const filePath = "folder/demo/file.txt";

console.log(path.basename(filePath));
```

**Output:**

```text
file.txt
```

You can also remove the file extension by providing it as the second argument.

```js
console.log(path.basename(filePath, ".txt"));
```

**Output:**

```text
file
```

---

### D. `path.dirname()`

The `dirname()` method returns the directory portion of a given path.

**Example:**

```js
const filePath = "folder/demo/file.txt";

console.log(path.dirname(filePath));
```

**Output:**

```text
folder/demo
```

It removes the filename and returns the directory containing the file.

---

### E. `path.extname()`

The `extname()` method returns the extension of a file.

**Example:**

```js
const filePath = "folder/demo/file.txt";

console.log(path.extname(filePath));
```

**Output:**

```text
.txt
```

More examples:

```js
console.log(path.extname("index.html"));  // .html
console.log(path.extname("app.js"));      // .js
console.log(path.extname("image.png"));   // .png
console.log(path.extname("file"));        // ""
```

---

### F. `path.parse()`

The `parse()` method breaks a path into different components and returns an object.

**Example:**

```js
const filePath = "C:/Users/Prithvi/demo/file.txt";

console.log(path.parse(filePath));
```

**Output:**

```js
{
  root: "C:/",
  dir: "C:/Users/Prithvi/demo",
  base: "file.txt",
  ext: ".txt",
  name: "file"
}
```

### Understanding the Properties

| Property | Description |
|---|---|
| `root` | Root directory of the path |
| `dir` | Directory containing the file |
| `base` | Filename with extension |
| `ext` | File extension |
| `name` | Filename without extension |

---

### G. `path.format()`

The `format()` method performs the opposite operation of `parse()`.

It creates a path string from an object containing path components.

**Example:**

```js
const filePath = path.format({
    dir: "folder/demo",
    name: "file",
    ext: ".txt"
});

console.log(filePath);
```

**Output:**

```text
folder/demo/file.txt
```

---

### H. `path.isAbsolute()`

The `isAbsolute()` method checks whether a given path is absolute.

It returns a boolean value (`true` or `false`).

**Example:**

```js
console.log(path.isAbsolute("C:/Users/demo.txt"));
console.log(path.isAbsolute("folder/demo.txt"));
```

**Output on Windows:**

```text
true
false
```

---

### I. `path.normalize()`

The `normalize()` method normalizes a path by resolving unnecessary separators and `.` or `..` segments.

**Example:**

```js
const filePath = "folder//demo/../file.txt";

console.log(path.normalize(filePath));
```

**Output:**

```text
folder\file.txt
```

The exact separator depends on the operating system.

---

## 4. Important Path Properties

Apart from methods, the `path` module also provides useful properties.

### `path.sep`

Returns the path segment separator used by the operating system.

```js
console.log(path.sep);
```

**Output:**

```text
\   // Windows
/   // Linux / macOS
```

### `path.delimiter`

Returns the delimiter used to separate multiple paths in environment variables such as `PATH`.

```js
console.log(path.delimiter);
```

**Output:**

```text
;   // Windows
:   // Linux / macOS
```

---

## 5. Using the `path` Module with the `fs` Module

The `fs` module handles actual file operations such as creating, reading, writing, and deleting files.

However, the `path` module helps us construct the correct file paths before performing those operations.

### Why do we need both?

Consider this folder structure:

```text
NodeJS/
│
├── demo/
│   ├── app.ts
│   └── files/
│
├── package.json
└── tsconfig.json
```

Suppose we want to create a file named `student.txt` inside the `files` folder.

Instead of manually writing the complete path, we can use `path.join()`.

### Example: Creating a File

```ts
import * as fs from "node:fs";
import * as path from "node:path";

const filePath = path.join(
    process.cwd(),
    "demo",
    "files",
    "student.txt"
);

fs.writeFileSync(filePath, "Student Name: Prithvi");

console.log("File created successfully!");
```

Here:

1. `process.cwd()` gets the current working directory.
2. `path.join()` combines the directory names and filename.
3. `fs.writeFileSync()` creates the file at the specified location.

> ⚠️ **Note:** The `files` directory must already exist. `writeFileSync()` does not automatically create missing parent directories.

### Example: Reading a File

```ts
import * as fs from "node:fs";
import * as path from "node:path";

const filePath = path.join(
    process.cwd(),
    "demo",
    "files",
    "student.txt"
);

const data = fs.readFileSync(filePath, "utf-8");

console.log(data);
```

### Example: Checking File Extension

```ts
import * as fs from "node:fs";
import * as path from "node:path";

const filePath = path.join(process.cwd(), "demo", "files", "student.txt");

const extension = path.extname(filePath);

if (extension === ".txt") {
    const data = fs.readFileSync(filePath, "utf-8");
    console.log(data);
}
```

### Example: Creating a Directory

```ts
import * as fs from "node:fs";
import * as path from "node:path";

const folderPath = path.join(process.cwd(), "demo", "newFolder");

fs.mkdirSync(folderPath, { recursive: true });

console.log("Directory created successfully!");
```

---

## 6. Difference Between `path.join()` and `path.resolve()`

Both methods are used to construct paths, but they behave differently.

| `path.join()` | `path.resolve()` |
|---|---|
| Joins path segments. | Resolves segments into an absolute path. |
| Does not guarantee an absolute path. | Always returns an absolute path. |
| Normalizes the resulting path. | Normalizes and resolves the resulting path. |
| Useful for combining directory names and filenames. | Useful when an absolute path is required. |

### Example

```js
console.log(path.join("demo", "file.txt"));

console.log(path.resolve("demo", "file.txt"));
```

**Example Output on Windows:**

```text
demo\file.txt

C:\Users\Prithvi\NodeJS\demo\file.txt
```
---

## 7. Final Takeaway

The **`path` module** is used to work with file and directory paths, while the **`fs` module** is used to perform operations on those files and directories.

They are commonly used together in Node.js applications.

```text
Node.js
   |
   | 
   ├── path module
   |      |
   |      └── Constructs and manipulates file paths
   |
   └── fs module
          |
          └── Creates, reads, writes, and deletes files
```

**Remember:**

- `path` tells Node.js **WHERE** a file is located.
- `fs` tells Node.js **WHAT TO DO** with that file.
