
// Runs Only after synchronus codes and before event loops starts
process.nextTick(() => {
    console.log('Next Tick Called')
})
// ------------------------------

const fs = require('fs')

console.log('1. Top Level Code')

const name = "Prithvi"; 

function greet() { 
    console.log("2. Hello", name, "From Function");
}

setTimeout(() => {  // Expired Timer Callback
    console.log("3. set Timeout 1");
}, 0);

setTimeout(() => {  // this task was pending so the I/O pooling loops back again
    console.log("5. set Timeout 2");
}, 2*1000); 

setImmediate(() => { 
    console.log('4. set immediate')
})

fs.readFile('./NodeJS/05_NodeJs Architecture/Event loop Demo/fsfile.txt','utf-8',(err, result) => {
    console.log(result)

    setTimeout(() => { console.log("1. set Timeout 1 (inside fs)")}, 0);
    setTimeout(() => { console.log("2. set Timeout 2 (inside fs)")}, 5*1000);
})

greet()


// Note: setTimer with 0 sec and setimmediate can interchange depending on the cpu current power