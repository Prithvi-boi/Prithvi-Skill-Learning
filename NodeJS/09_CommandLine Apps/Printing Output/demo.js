const process = require("node:process");

console.log(process.stdout.isTTY);
console.log(process.stderr.isTTY);

process.stdout.write("Hello world\n");
process.stderr.write("Error\n");

process.stdout.write("Hello Prithvi\n");
process.stderr.write("Error2\n");

process.stderr.write("Error3\n");
process.stdout.write("Hello Gokue\n");