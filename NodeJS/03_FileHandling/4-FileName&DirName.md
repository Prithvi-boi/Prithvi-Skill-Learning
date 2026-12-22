
# 📂 `__filename` and `__dirname` in Node.js

## 1. Introduction

In Node.js, `__filename` and `__dirname` are special variables available by default in **CommonJS modules**.

They provide information about the location of the currently executing JavaScript file.

- **`__filename`** → Returns the absolute path of the current file, including its filename.
- **`__dirname`** → Returns the absolute path of the directory containing the current file.

> 🟢 **Important:** These variables are available directly in CommonJS modules. They are not available directly in native ES Modules.

---

## 2. What is `__filename`?

`__filename` is a special variable that returns the **absolute path of the currently executing JavaScript file**, including its filename and extension.

### Example

Suppose we have the following folder structure:

```text
NodeJS/
│
├── demo/
│   └── app.js
│
└── package.json
```

Inside `app.js`:

```js
console.log(__filename);
```

**Example Output:**

```text
C:\Users\Prithvi\NodeJS\demo\app.js
```

As you can see, it returns the complete path of the current file.

### Important Points

- Returns an absolute file path.
- Includes the filename and extension.
- Its value is associated with the current CommonJS module.
- It does not depend on the directory from which the Node.js process was launched.

---

## 3. What is `__dirname`?

`__dirname` is a special variable that returns the **absolute path of the directory containing the currently executing JavaScript file**.

Unlike `__filename`, it does not include the filename.

### Example

Using the same folder structure:

```text
NodeJS/
│
├── demo/
│   └── app.js
│
└── package.json
```

Inside `app.js`:

```js
console.log(__dirname);
```

**Example Output:**

```text
C:\Users\Prithvi\NodeJS\demo
```

As you can see, it returns only the directory path.

### Important Points

- Returns an absolute directory path.
- Does not include the current filename.
- Its value is associated with the current CommonJS module.
- It does not depend on the directory from which the Node.js process was launched.

---

---

## 4. Difference Between `__dirname` and `process.cwd()`

These two are often confused because both return directory paths.

However, they refer to different locations.

### `__dirname`

Returns the directory containing the current JavaScript file.

### `process.cwd()`

Returns the current working directory of the Node.js process, which is generally the directory from which the process was launched.

### Example Folder Structure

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

From the `NodeJS` directory.

Inside `app.js`:

```js
console.log("__dirname:", __dirname);

console.log("process.cwd():", process.cwd());
```

**Output:**

```text
__dirname:
C:\Users\Prithvi\NodeJS\demo

process.cwd():
C:\Users\Prithvi\NodeJS
```

### Comparison

| `__dirname` | `process.cwd()` |
|---|---|
| Returns the current file's directory. | Returns the process's working directory. |
| Does not change based on where the process is launched. | Depends on where the process is launched. |
| Available in CommonJS. | Available in both CommonJS and ESM. |
| Useful for file-relative paths. | Useful for working-directory-relative paths. |

---

## 7. Are `__filename` and `__dirname` Available in ES Modules?

No. In native ES Modules (ESM), `__filename` and `__dirname` are not available directly.

However, we can achieve similar functionality using `import.meta.url`.

### Using `import.meta.url`

`import.meta.url` returns the URL of the current ES module.

Example:

```js
console.log(import.meta.url);
```

**Example Output:**

```text
file:///C:/Users/Prithvi/NodeJS/demo/app.js
```

Notice that it returns a file URL rather than a normal filesystem path.

### Converting the URL into a File Path

We can use the `fileURLToPath()` method from the built-in `node:url` module.

```js
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);

console.log(__filename);
```

**Output:**

```text
C:\Users\Prithvi\NodeJS\demo\app.js
```

### Getting the Directory Path

We can use the `dirname()` method from the `path` module.

```js
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);

const __dirname = path.dirname(__filename);

console.log(__dirname);
```

**Output:**

```text
C:\Users\Prithvi\NodeJS\demo
```

### Alternative: Using `fileURLToPath()` and `dirname()`

```js
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
```

Now we can use `__filename` and `__dirname` as ordinary variables in our ES Module.

> 🟢 **Note:** These are manually created variables in ESM. They are not the built-in CommonJS variables.

---

