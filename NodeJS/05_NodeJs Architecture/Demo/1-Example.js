
// Blocking Code Example

const fs = require('fs')

console.log('Blocking')
console.log(1)

// Synchronus Task (Blocking)
const result = fs.readFileSync('./NodeJS/05_NodeJs Architecture/Demo/mytext.txt','utf-8')
console.log(result);

console.log(2)

// -------------------------
console.log('\n')
console.log('Non-Blocking')
console.log(1)

// Synchronus Task (Blocking)
fs.readFile('./NodeJS/05_NodeJs Architecture/Demo/mytext.txt','utf-8',(err,result) => {
    console.log(result)
})

console.log(2)

// You should prefer mostly non-blocking operation over blocking operation in your code base 