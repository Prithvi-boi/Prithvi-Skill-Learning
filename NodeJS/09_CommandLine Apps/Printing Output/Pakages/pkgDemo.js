import chalk from 'chalk'
import figlet from 'figlet';
import cliProgress from 'cli-progress';

console.log(chalk.green("success"))
console.log(chalk.red("success is the key"))
console.log(chalk.yellow("don't chase women"))
console.log(chalk.blue("chase your goals!"))
console.log(chalk.bgYellow(chalk.blue("puh will destroy you!")))

figlet.text(
    "Prithvi Beldar",
    {font: "Speed"},
    (err,data) => {
    if (err) {
        return
    }

    console.log(data);
})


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