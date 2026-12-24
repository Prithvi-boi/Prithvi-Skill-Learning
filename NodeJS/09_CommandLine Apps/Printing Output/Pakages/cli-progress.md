# 📊 cli-progress Package in Node.js

## 1. What is cli-progress?

**cli-progress** is an npm package used to display progress bars in the terminal.

It helps users track the progress of long-running operations such as:

- File downloads and uploads
- Database migrations
- Batch processing
- File processing
- Data transfers

Instead of leaving users wondering how much work is completed, we can display a progress bar with a completion percentage.

## 2. Installation

Install the package using npm:

```bash
npm install cli-progress
```

Import using CommonJS:

```js
const cliProgress = require('cli-progress');
```

Or ES Modules:

```js
import cliProgress from 'cli-progress';
```

## 3. Basic Usage

Let's create a simple progress bar.

```js
const cliProgress = require('cli-progress');

// Create a progress bar
const bar = new cliProgress.SingleBar({},
    cliProgress.Presets.shades_classic
);

// Start the progress bar
bar.start(100, 0);

// Update progress
let value = 0;

const timer = setInterval(() => {
    value += 10;

    bar.update(value);

    if (value >= 100) {
        clearInterval(timer);
        bar.stop();
        console.log("Task completed!");
    }
}, 500);
```

**Output:**

```text
 100% |████████████████████████████████| 100/100
Task completed!
```

The progress bar updates every 500 milliseconds until it reaches 100%.

## 4. Important Methods

| Method | Description |
|---|---|
| `start(total, current)` | Starts the progress bar |
| `update(value)` | Updates the current progress |
| `increment(value)` | Increases progress by a given amount |
| `stop()` | Stops the progress bar |
| `setTotal(value)` | Changes the total progress value |

## 5. Using Custom Values

We can also display additional information alongside the progress bar.

```js
const cliProgress = require('cli-progress');

const bar = new cliProgress.SingleBar({
    format: 'Progress |{bar}| {percentage}% | {value}/{total} Files'
});

bar.start(50, 0);

let count = 0;

const timer = setInterval(() => {
    count += 5;

    bar.update(count);

    if (count >= 50) {
        clearInterval(timer);
        bar.stop();
    }
}, 300);
```

Here:
- `{bar}` displays the progress bar.
- `{percentage}` displays completion percentage.
- `{value}` displays current progress.
- `{total}` displays the maximum progress.

## 6. Multiple Progress Bars

`cli-progress` also supports displaying multiple progress bars using `MultiBar`.

```js
const cliProgress = require('cli-progress');

const multiBar = new cliProgress.MultiBar(
    {},
    cliProgress.Presets.shades_classic
);

const bar1 = multiBar.create(100, 0);
const bar2 = multiBar.create(200, 0);

let value = 0;

const timer = setInterval(() => {
    value += 10;

    bar1.update(value);
    bar2.update(value * 2);

    if (value >= 100) {
        clearInterval(timer);
        multiBar.stop();
    }
}, 300);
```

## 7. Important Concepts

| Concept | Description |
|---|---|
| `SingleBar` | Creates a single progress bar |
| `MultiBar` | Creates multiple progress bars |
| `Presets` | Provides predefined progress bar styles |
| `start()` | Initializes the progress bar |
| `update()` | Updates progress |
| `increment()` | Increases progress |
| `stop()` | Stops the progress bar |

## 8. Important Points

- `cli-progress` is used to display progress in CLI applications.
- It is especially useful for long-running tasks.
- Progress is generally calculated using current value and total value.
- It supports customizable formats and multiple progress bars.
- It displays progress; it does not perform the actual task.

**Remember:** `cli-progress` helps users understand how much of a long-running operation has been completed.