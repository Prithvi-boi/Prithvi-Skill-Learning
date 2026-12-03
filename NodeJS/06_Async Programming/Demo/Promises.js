
function giveAccess(tag) {
    if (tag == 'admin'){
        return true
    }else{
        return false
    }
}

const getAccess = new Promise((resolve,reject) => {
    let access = giveAccess('admin')

    if (access) {
        resolve("Access Granted")
    }else{
        reject("Access Denied")
    }
})

getAccess.then((result)=>{
    console.log(result)
    return result
})
.then((result) => {
    console.log('Hello',result)
})
.catch((error) => {
    console.log('Something went wrong')
})
