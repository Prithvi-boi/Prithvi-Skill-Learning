const process = require("process");
process.on("uncaughtException",(error) => {
    console.log(error.name, "This is the Range error")
})


function recurtionfunc(n) {
    if (n == 0) {
        return 1
    }
    return 1 + recurtionfunc(n + 1)
}

let a = recurtionfunc(5)
console.log(a);

