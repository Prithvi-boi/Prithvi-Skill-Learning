
setTimeout(() => {  // Nodejs: start the function's timer
    console.log("Timer completed");
}, 0);

setImmediate(() => {  // Nodejs: initialize setimmediate function
    console.log('Hello from set immediate')
})

/*OUTPUT:

Hello from set immediate
Timer completed

*/

// Even tough setImmediate is after the Events callbacks in the node process, the execution of setimmediate depends on the power of the cpu
