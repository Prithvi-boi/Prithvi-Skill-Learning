# 📦 Prompts Package in Node.js

## 1. What is Prompts?

**Prompts** is a lightweight npm package used to build interactive command-line applications (CLI).

It allows us to ask questions and collect user responses through the terminal.

It supports different types of prompts, such as:

- Text input
- Password input
- Number input
- Confirmation (Yes/No)
- List selection
- Multiple selection

It also supports keyboard navigation for interactive selections.

## 2. Installation

Install the package using npm:

```bash
npm install prompts
```

Import the package using ES Modules:

```js
import prompts from 'prompts';
```

For CommonJS:

```js
const prompts = require('prompts');
```

## 3. Basic Syntax

The `prompts()` function accepts an object containing the question configuration.

```js
const response = await prompts({
    type: 'text',
    name: 'username',
    message: 'Enter your name:'
});

console.log(response.username);
```

**Output:**

```text
? Enter your name: Prithvi
Prithvi
```

### Understanding the Properties

| Property | Description |
|---|---|
| `type` | Defines the type of prompt |
| `name` | Property name used to store the answer |
| `message` | Question displayed to the user |
| `initial` | Default value |
| `choices` | Options displayed in selection prompts |
| `validate` | Validates the user's input |

## 4. Different Types of Prompts

### A. Text

Accepts text input from the user.

```js
const response = await prompts({
    type: 'text',
    name: 'username',
    message: 'Enter your name:'
});
```

### B. Password

Accepts password input without displaying the actual characters.

```js
const response = await prompts({
    type: 'password',
    name: 'password',
    message: 'Enter your password:'
});
```

### C. Number

Accepts numerical input.

```js
const response = await prompts({
    type: 'number',
    name: 'age',
    message: 'Enter your age:'
});
```

### D. Confirm

Asks a Yes/No question.

```js
const response = await prompts({
    type: 'confirm',
    name: 'continue',
    message: 'Do you want to continue?'
});

console.log(response.continue);
```

Returns `true` or `false`.

### E. Select

Allows the user to select one option from a list.

```js
const response = await prompts({
    type: 'select',
    name: 'language',
    message: 'Choose a language:',
    choices: [
        { title: 'JavaScript', value: 'js' },
        { title: 'Python', value: 'py' },
        { title: 'Java', value: 'java' }
    ]
});

console.log(response.language);
```

### F. Multiselect

Allows the user to select multiple options.

```js
const response = await prompts({
    type: 'multiselect',
    name: 'skills',
    message: 'Select your skills:',
    choices: [
        { title: 'JavaScript', value: 'js' },
        { title: 'React', value: 'react' },
        { title: 'Node.js', value: 'node' }
    ]
});

console.log(response.skills);
```

## 5. Input Validation

We can use the `validate` property to check whether the user's input is valid.

```js
const response = await prompts({
    type: 'number',
    name: 'age',
    message: 'Enter your age:',

    validate: (value) => {
        return value >= 18 || 'You must be at least 18!';
    }
});
```

- Return `true` when the input is valid.
- Return an error message when the input is invalid.

## 6. Important Concepts

| Concept | Description |
|---|---|
| `prompts()` | Displays interactive questions |
| `type` | Specifies the prompt type |
| `name` | Stores the answer under a property name |
| `message` | Displays the question |
| `choices` | Defines selection options |
| `validate` | Validates user input |
| `await` | Waits for the user's response |

## 7. Important Note

The `prompts` package and `@inquirer/prompts` are two different npm packages.

Their APIs are different:

**Prompts:**
```js
await prompts({
    type: 'text',
    name: 'username',
    message: 'Enter your name:'
});
```

**Inquirer:**
```js
await input({
    message: 'Enter your name:'
});
```

**Remember:** The `prompts` package helps us build interactive CLI applications by collecting user input through different types of terminal prompts.