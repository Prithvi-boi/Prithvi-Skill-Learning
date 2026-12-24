# 📦 Inquirer Package in Node.js

## 1. What is Inquirer.js?

**Inquirer.js** is a popular npm package used to create interactive command-line applications (CLI).

Instead of asking users to type everything manually, Inquirer provides interactive prompts such as:

- Text input
- Password input
- Number input
- List selection
- Checkbox selection
- Confirmation (Yes/No)

It is particularly useful for building CLI applications that require user interaction.

## 2. Installation

Install Inquirer using npm:

```bash
npm install @inquirer/prompts
```

## 3. Basic Usage

Inquirer provides different prompt functions for collecting user input.

Example: Asking the user's name.

```js
import { input } from '@inquirer/prompts';

const name = await input({
    message: 'What is your name?'
});

console.log(`Welcome, ${name}!`);
```

**Output:**

```text
? What is your name? Prithvi
Welcome, Prithvi!
```

Here:
- `input()` displays a text prompt.
- `message` specifies the question.
- `await` waits for the user's response.
- The response is stored in the `name` variable.

## 4. Different Types of Prompts

### A. Input

Used to accept text from the user.

```js
import { input } from '@inquirer/prompts';

const name = await input({
    message: 'Enter your name:'
});
```

### B. Password

Used to accept passwords without displaying the entered characters.

```js
import { password } from '@inquirer/prompts';

const userPassword = await password({
    message: 'Enter your password:'
});
```

### C. Number

Used to accept numerical input.

```js
import { number } from '@inquirer/prompts';

const age = await number({
    message: 'Enter your age:'
});
```

### D. Select

Used to display a list of options where the user can select one.

```js
import { select } from '@inquirer/prompts';

const language = await select({
    message: 'Choose a language:',
    choices: [
        { name: 'JavaScript', value: 'js' },
        { name: 'Python', value: 'py' },
        { name: 'Java', value: 'java' }
    ]
});

console.log(language);
```

### E. Checkbox

Used when the user can select multiple options.

```js
import { checkbox } from '@inquirer/prompts';

const skills = await checkbox({
    message: 'Select your skills:',
    choices: [
        { name: 'JavaScript', value: 'js' },
        { name: 'React', value: 'react' },
        { name: 'Node.js', value: 'node' }
    ]
});

console.log(skills);
```

### F. Confirm

Used to ask Yes/No questions.

```js
import { confirm } from '@inquirer/prompts';

const answer = await confirm({
    message: 'Do you want to continue?'
});

console.log(answer);
```

Returns `true` or `false`.

## 5. Important Concepts

| Concept | Description |
|---|---|
| `input()` | Accepts text input |
| `password()` | Accepts hidden password input |
| `number()` | Accepts numerical input |
| `select()` | Allows selecting one option |
| `checkbox()` | Allows selecting multiple options |
| `confirm()` | Accepts Yes/No confirmation |
| `await` | Waits for the user's response |
| `choices` | Defines available selection options |

## 6. Important Note

Inquirer.js has multiple APIs and versions.

This README uses the modern `@inquirer/prompts` package, which provides individual prompt functions.

To use `import`, make sure your project is configured for ES Modules.

**Remember:** Inquirer makes command-line applications interactive by allowing users to provide input through user-friendly terminal prompts.