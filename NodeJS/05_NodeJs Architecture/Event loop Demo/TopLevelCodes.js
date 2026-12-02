
// These are some of the example of top level code which nodejs execute after initializing

console.log('Hello world') // Nodejs: logs the text in terminal

const name = "Prithvi"; // Nodejs: store some text in variable 'name'

function greet() { // Nodejs: initialize and store greet function
    console.log("Hello", name);
}

setTimeout(() => {  // Nodejs: start the function's timer
    console.log("Timer completed");
}, 0);

setImmediate(() => {  // Nodejs: initialize setimmediate function
    console.log('Hello from set immediate')
})

greet()


/*OUTPUT:

Hello world
Hello Prithvi
Timer completed
Hello from set immediate

*/