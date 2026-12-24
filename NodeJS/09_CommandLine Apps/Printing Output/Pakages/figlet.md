# 🔠 Figlet Package in Node.js

## 1. What is Figlet?

**Figlet** is an npm package used to generate large ASCII text banners in the terminal.

It converts normal text into decorative characters using different font styles.

It is commonly used in CLI applications to display:
- Application names
- Welcome messages
- Startup banners
- Decorative headings

## 2. Installation

Install Figlet using npm:

```bash
npm install figlet
```

Import it using CommonJS:

```js
const figlet = require('figlet');
```

Or using ES Modules:

```js
import figlet from 'figlet';
```

## 3. Basic Usage

Figlet provides a `text()` method to convert normal text into ASCII art.

```js
const figlet = require('figlet');

figlet.text('Node.js', (err, data) => {
    if (err) {
        console.log('Something went wrong...');
        return;
    }

    console.log(data);
});
```

**Output:**

```text
 _   _           _      _      
| \ | | ___   __| | ___| | ___  
|  \| |/ _ \ / _` |/ _ \ |/ _ \ 
| |\  | (_) | (_| |  __/ | (_) |
|_| \_|\___/ \__,_|\___|_|\___/
```

## 4. Using Different Fonts

Figlet supports multiple ASCII art fonts.

We can specify a font using the `font` option.

```js
figlet.text('Node.js', {
    font: 'Standard'
}, (err, data) => {
    if (err) return;

    console.log(data);
});
```

Other font examples include:
- Standard
- Slant
- Big
- Small
- Ghost
- Doom

## 5. Using textSync()

Figlet also provides `textSync()` to generate ASCII text synchronously.

```js
const figlet = require('figlet');

const banner = figlet.textSync('Welcome!', {
    font: 'Big'
});

console.log(banner);
```

Unlike `text()`, `textSync()` returns the generated ASCII text directly instead of using a callback.

## 6. Important Methods

| Method | Description |
|---|---|
| `figlet.text()` | Generates ASCII text asynchronously |
| `figlet.textSync()` | Generates ASCII text synchronously |
| `figlet.fonts()` | Retrieves available font names |
| `figlet.fontsSync()` | Retrieves available font names synchronously |

## 7. Practical Example

Let's create a welcome banner for a CLI application.

```js
const figlet = require('figlet');
const chalk = require('chalk');

const banner = figlet.textSync('Node CLI', {
    font: 'Slant'
});

console.log(chalk.green(banner));
console.log(chalk.yellow('Welcome to my application!'));
```

Here, we combine:
- **Figlet:** Generates ASCII art.
- **Chalk:** Adds colors to terminal output.

## 8. Important Points

- Figlet converts normal text into ASCII art.
- It supports multiple decorative fonts.
- `text()` uses a callback.
- `textSync()` returns the result directly.
- It is commonly used to create attractive CLI banners.

**Remember:** Figlet is used to make command-line applications visually appealing by displaying decorative text banners.