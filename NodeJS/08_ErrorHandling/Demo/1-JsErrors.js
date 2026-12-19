
try {
    console.log(a)
} catch (error) {
    if (error instanceof TypeError) {
        console.log("TypeError")
    }else if (error instanceof ReferenceError){
        console.log("a is missing")
        // console.log(error)
    }
}