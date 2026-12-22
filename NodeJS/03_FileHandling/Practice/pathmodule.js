
const path = require("node:path")

const currentDirectory = process.cwd()
const practiceDirectory = path.join(currentDirectory,"03_FileHandling/Practice")

const currentFile = __filename
console.log(currentDirectory);
console.log(practiceDirectory);

console.log(currentFile)

// c:\Users\prithvi\OneDrive\Coding\LEARNING\Prithvi-Skill-Learning\NodeJS\03_FileHandling\Practice\pathmodule.js
console.log(path.extname(currentFile));
console.log(path.basename(currentFile));
console.log(path.basename(currentDirectory));
console.log(path.basename(practiceDirectory));

/* OUTPUT:
.js
pathmodule.js
NodeJS
Practice
*/

// console.log(path.dirname(currentDirectory))
// console.log(path.dirname(path.dirname(currentDirectory)))

// All in one
console.log(path.parse(currentFile))
console.log(path.parse(currentFile).base)

// Oposite of parse
let parsedFile = path.parse(currentFile)
console.log("-- Format parsed path", path.format(parsedFile));


// Combine current directory + given file name or path
console.log(path.resolve("mydir",'Prithvi.js'))

console.log(path.delimiter); // return the limiter based on os : ';' for windows and ':' for mac
console.log(path.sep); // return the seperator based on os : '\' for windows and '/' for mac

console.log(path.isAbsolute("C:/Users/prithvi")); // true
console.log(path.isAbsolute('mydir/Prithvi.js')); // false

let from = path.join(currentDirectory,"02_Modules/CommonJS")
let to = path.join(currentDirectory,"03_FileHandling/Practice")
console.log(`Relative path from ${path.basename(path.dirname(from)) + '/' + path.basename(from)} to ${path.basename(to)} is ${path.relative(from, to)}`)
// calculates the relative path from one specified directory to another specified directory.

console.log(path.normalize("C:\\Users\\\\prithvi\\\\Documents"));
// C:\Users\prithvi\Documents

console.log(path.matchesGlob("index.js", "**js")) // true
console.log(path.matchesGlob("index.html", "**html")) // true
console.log(path.matchesGlob("style.html", "**css")) // false