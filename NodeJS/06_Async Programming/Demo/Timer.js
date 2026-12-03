
const timer = setTimeout(() => {
    console.log('Timeout')
}, 5000);

console.log('Hello')

setImmediate(() => {
    console.log('Immediate')
})

clearTimeout(() => timer)