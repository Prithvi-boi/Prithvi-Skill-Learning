# 🌍 Environment Variables in Node.js

## 1. What are Environment Variables?

Environment variables are **key-value pairs** stored outside our application's source code. They provide configuration values that our application can access at runtime.

In Node.js, we access them using `process.env`.

```js
console.log(process.env.PORT);
```

## 2. Why Do We Use Them?

We use environment variables to:

- **Security:** Keep sensitive information like API keys, passwords and database credentials outside source code.
- **Configuration:** Store values that might change between development and production.
- **Flexibility:** Change application settings without modifying the source code.
- **Portability:** Run the same application in different environments with different configurations.

## 3. Where Do We Use Them?

Common use cases include:

| Variable | Purpose |
|---|---|
| `PORT` | Server port number |
| `DATABASE_URL` | Database connection string |
| `API_KEY` | API authentication |
| `JWT_SECRET` | Signing and verifying JWTs |
| `NODE_ENV` | Identifying development or production mode |

## 4. Example

Instead of hardcoding credentials:

```js
const password = "mySecretPassword";
```

We store them in an environment file:

**.env**
```env
PORT=5000
DB_PASSWORD=mySecretPassword
```

Access them in Node.js:

```js
console.log(process.env.PORT);
console.log(process.env.DB_PASSWORD);
```


<br>
<br>
<br>

# 🌍 process.env in Node.js

## 1. What is process.env?

In Node.js, `process.env` is an object that contains the **environment variables** of the current process.

Environment variables are values stored outside our source code that can be accessed by our application.

They are commonly used to store:
- Application configuration
- Database URLs
- API keys
- Port numbers
- Environment modes (development/production)
- Secret credentials

**Syntax:**

```js
process.env.VARIABLE_NAME
```

Example:

```js
console.log(process.env.USERNAME);
console.log(process.env.PATH);
```

---

## 2. Creating Environment Variables

We can create environment variables directly from the terminal.

### Windows (PowerShell)

```powershell
$env:APP_NAME = "My Node App"
```

### Windows (CMD)

```cmd
set APP_NAME=My Node App
```

### Linux / macOS / Git Bash

```bash
export APP_NAME="My Node App"
```

Now access the variable inside your Node.js application:

```js
console.log(process.env.APP_NAME);
```

**Output:**

```text
My Node App
```

> 🟡 Environment variables set this way are generally available only to the current terminal session and its child processes.

---

## 3. Using Environment Variables in Node.js

Let's understand with a practical example.

```js
const PORT = process.env.PORT || 3000;

console.log(`Server is running on port ${PORT}`);
```

Here:

- `process.env.PORT` retrieves the PORT environment variable.
- `|| 3000` provides a default value if PORT is missing or empty.

If PORT is set to `5000`, the output will be:

```text
Server is running on port 5000
```

Otherwise:

```text
Server is running on port 3000
```

---

## 4. Using a .env File

Instead of setting environment variables manually in the terminal, we can store them in a `.env` file.

Create a file named `.env` in your project root.

**.env**

```env
PORT=5000
APP_NAME=MyNodeApp
DATABASE_URL=mongodb://localhost:27017/MyDB
```

Node.js can load these variables into `process.env`.

### Using dotenv Package

First, install the package:

```bash
npm install dotenv
```

Import and configure it in your application:

```js
require('dotenv').config();

console.log(process.env.PORT);
console.log(process.env.APP_NAME);
```

**Output:**

```text
5000
MyNodeApp
```

### Using Built-in Node.js Support

Modern Node.js versions also support loading `.env` files without installing an external package.

Run:

```bash
node --env-file=.env index.js
```

Now you can access the variables directly:

```js
console.log(process.env.PORT);
```

---

## 5. Important Points to Remember

1. `process.env` is an object provided by Node.js.
2. Environment variable values are generally returned as **strings**.
3. If a variable doesn't exist, its value will be `undefined`.
4. Environment variables help separate configuration from application code.
5. Never upload sensitive `.env` files to GitHub.
6. Add `.env` to your `.gitignore` file.

**.gitignore**

```gitignore
.env
```

### Converting Environment Variables

Since environment variables are strings, convert them when working with numbers or booleans.

```js
const PORT = Number(process.env.PORT);

const isProduction = process.env.NODE_ENV === 'production';
```

---
