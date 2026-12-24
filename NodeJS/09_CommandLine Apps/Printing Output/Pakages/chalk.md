# 🎨 Chalk Package in Node.js

## 1. What is Chalk?

**Chalk** is a popular npm package used to add colors and styles to terminal output.

It makes command-line applications more readable by highlighting important information such as success messages, warnings, errors and headings.

For example:
- Green → Success messages
- Red → Error messages
- Yellow → Warnings
- Blue → Information

## 2. Installation

Install Chalk using npm:

```bash
npm install chalk
```

Import it using ES Modules:

```js
import chalk from 'chalk';
```

For CommonJS, modern Chalk versions (v5+) do not support `require()`. Use dynamic import or configure your project for ES Modules.

## 3. Basic Usage

Chalk provides methods to apply colors to strings.

```js
import chalk from 'chalk';

console.log(chalk.green("Success!"));
console.log(chalk.red("Something went wrong!"));
console.log(chalk.yellow("Warning!"));
console.log(chalk.blue("Information"));
```

## 4. Text Styling

We can also apply different styles to terminal text.

```js
console.log(chalk.bold("Bold Text"));
console.log(chalk.italic("Italic Text"));
console.log(chalk.underline("Underlined Text"));
console.log(chalk.strikethrough("Strikethrough Text"));
```

## 5. Combining Colors and Styles

We can combine multiple styles together.

```js
console.log(chalk.bold.green("Operation Successful!"));

console.log(chalk.bold.red("Critical Error!"));

console.log(chalk.underline.blue("Visit Documentation"));
```

We can also use background colors:

```js
console.log(chalk.bgGreen.black(" SUCCESS "));
console.log(chalk.bgRed.white(" ERROR "));
```

## 6. Common Chalk Methods

| Method | Description |
|---|---|
| `chalk.red()` | Red text |
| `chalk.green()` | Green text |
| `chalk.yellow()` | Yellow text |
| `chalk.blue()` | Blue text |
| `chalk.magenta()` | Magenta text |
| `chalk.cyan()` | Cyan text |
| `chalk.bold()` | Bold text |
| `chalk.italic()` | Italic text |
| `chalk.underline()` | Underlined text |
| `chalk.bgRed()` | Red background |
| `chalk.bgGreen()` | Green background |

## 7. Practical Example

```js
import chalk from 'chalk';

console.log(chalk.bold.cyan("===== Node.js CLI ====="));

console.log(chalk.green("✔ Server started successfully"));

console.log(chalk.yellow("⚠ Check your configuration"));

console.log(chalk.red("✖ Database connection failed"));
```

## 8. Important Points

- Chalk is used to style terminal output.
- It does not change the actual text; it adds ANSI color/style formatting.
- It is commonly used in CLI applications.
- Chalk v5+ supports ES Modules (ESM), not CommonJS `require()`.
- Chalk automatically detects terminal color support.

**Remember:** Chalk makes CLI applications more visually appealing and improves readability by highlighting different types of messages.