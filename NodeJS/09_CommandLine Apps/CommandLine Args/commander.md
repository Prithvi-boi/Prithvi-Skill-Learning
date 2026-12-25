# Commander.js in Node.js

**Commander.js** is a lightweight and powerful Node.js package used to build command-line interfaces (CLIs).

It helps us create custom terminal commands, accept arguments, define options, and handle user input without manually parsing `process.argv`.

## 1. Installation

```bash
npm install commander
```

## 2. Basic Example

```js
const { Command } = require('commander');

const program = new Command();

program
  .name('myapp')
  .description('My first CLI application')
  .version('1.0.0');

program.parse();
```

Here:
- `Command` creates a CLI program.
- `.name()` sets the CLI application name.
- `.description()` provides a description.
- `.version()` defines the application version.
- `.parse()` processes the command-line input.

## 3. Creating a Command

A command represents an action that the user can execute.

```js
const { Command } = require('commander');

const program = new Command();

program
  .command('greet')
  .description('Greet a user')
  .action(() => {
    console.log('Hello, welcome!');
  });

program.parse();
```

Run:

```bash
node app.js greet
```

Output:

```text
Hello, welcome!
```

## 4. Using Arguments

Arguments are required values passed after a command.

```js
program
  .command('greet <name>')
  .description('Greet a user by name')
  .action((name) => {
    console.log(`Hello ${name}!`);
  });

program.parse();
```

Run:

```bash
node app.js greet Prithvi
```

Output:

```text
Hello Prithvi!
```

Here, `<name>` represents a required argument.

Use `[name]` instead if the argument is optional.

## 5. Using Options

Options are additional settings or flags provided by the user.

```js
program
  .option('-d, --debug', 'Enable debug mode');

program.parse();

const options = program.opts();

if (options.debug) {
  console.log('Debug mode enabled!');
}
```

Run:

```bash
node app.js --debug
```

Output:

```text
Debug mode enabled!
```

- `-d` is the short option.
- `--debug` is the long option.
- `program.opts()` returns the parsed options.

## 6. Arguments vs Options

| Arguments | Options |
|---|---|
| Provide values to a command | Modify how a command behaves |
| Usually required or positional | Usually optional |
| Example: `greet Prithvi` | Example: `--debug` |

## 7. Useful Features

| Method | Purpose |
|---|---|
| `.name()` | Sets the CLI name |
| `.description()` | Adds a description |
| `.version()` | Sets the version |
| `.command()` | Creates a command |
| `.argument()` | Defines an argument |
| `.option()` | Defines an option |
| `.action()` | Executes logic for a command |
| `.parse()` | Parses terminal input |
| `.opts()` | Retrieves parsed options |

## 8. Why Commander.js?

- No need to manually parse `process.argv`.
- Easily create multiple commands.
- Supports required and optional arguments.
- Supports short and long options.
- Provides built-in help and version options.

**In short:** `process.argv` gives us raw command-line arguments, whereas Commander.js provides a structured way to build complete CLI applications.