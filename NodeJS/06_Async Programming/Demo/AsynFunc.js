
async function giveAccess(tag) {
    console.log("Checking...")
    return new Promise((resolve, reject) => {
        setTimeout(() => {        
            if (tag == 'admin'){
                resolve("Access Granted")
            }else{
                reject("Access Denied")
            }
        }, 2000);
    })
}

let getResult = await giveAccess('admin')
let getAccess = giveAccess('admin')

getAccess.then((result)=>{
    console.log(result)
    return result
})
.then((result) => {
    console.log('Hello admin',result, 'for you')
})
.catch((error) => {
    console.log('Something went wrong')
})
