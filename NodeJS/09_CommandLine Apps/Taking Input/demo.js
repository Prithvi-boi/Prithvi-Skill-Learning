const process = require("node:process");

// process.stdin.on("data",(data) => {
//     console.log("You entered:" , data.toString());
// })


console.log("Enter your name:");

process.stdin.on('data', (data) => {
    const name = (data.toString()).trim();

    console.log(`Welcome, ${name}!`);

    process.stdin.pause();
});

