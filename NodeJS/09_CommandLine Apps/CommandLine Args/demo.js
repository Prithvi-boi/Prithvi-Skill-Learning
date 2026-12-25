const process = require("node:process");

console.log(process.argv);
console.log(process.argv[0]);
console.log(process.argv[1]);
console.log(process.argv[2]);

/*
TERMINAL$ node demo.js
-------------------------------------
[
  'C:\\Program Files\\nodejs\\node.exe',
  'C:\\Users\\prithvi\\OneDrive\\Coding\\LEARNING\\Prithvi-Skill-Learning\\NodeJS\\09_CommandLine Apps\\CommandLine Args\\demo.js'
]
C:\Program Files\nodejs\node.exe
C:\Users\prithvi\OneDrive\Coding\LEARNING\Prithvi-Skill-Learning\NodeJS\09_CommandLine Apps\CommandLine Args\demo.js
undefined
*/



// ----------------- Commander pkg

const { Command } = require('commander');

const program = new Command();

program
  .command('greet')
  .description('Greet a user')
  .action(() => {
    console.log('Hello, welcome!');
  });

program.parse();
