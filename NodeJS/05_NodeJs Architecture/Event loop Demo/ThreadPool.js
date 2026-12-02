
const crypto = require('crypto')

const start = Date.now()

// ------------------- Changing the default Thread Pool size

// process.env.UV_THREADPOOL_SIZE = 6; // Not working somehow
/*
``` Write this in Terminal
> $env:UV_THREADPOOL_SIZE=6
```
*/

// ----------------------------

crypto.pbkdf2('password1','salt1',100000, 1024, 'sha512', ()=>{
    console.log(`${Date.now() - start}ms`,'Password 1 Done')
})
crypto.pbkdf2('password2','salt1',100000, 1024, 'sha512', ()=>{
    console.log(`${Date.now() - start}ms`,'Password 2 Done')
})
crypto.pbkdf2('password3','salt1',100000, 1024, 'sha512', ()=>{
    console.log(`${Date.now() - start}ms`,'Password 3 Done')
})
crypto.pbkdf2('password4','salt1',100000, 1024, 'sha512', ()=>{
    console.log(`${Date.now() - start}ms`,'Password 4 Done')
})

// ------------------- Exceding Default Thread Pool size (4)

crypto.pbkdf2('password5','salt1',100000, 1024, 'sha512', ()=>{
    console.log(`${Date.now() - start}ms`,'Password 5 Done')
})
crypto.pbkdf2('password6','salt1',100000, 1024, 'sha512', ()=>{
    console.log(`${Date.now() - start}ms`,'Password 6 Done')
})



/*BEFORE CHANGING THREADPOOL SIZE

5082ms Password 2 Done
5142ms Password 1 Done
5143ms Password 3 Done
5242ms Password 4 Done

8329ms Password 5 Done <- Waits for the previous thread to finish its task
8336ms Password 6 Done
*/

//---------------------

/*AFTER CHANGING THREADPOOL SIZE to 6

7325ms Password 1 Done
7389ms Password 2 Done
7390ms Password 3 Done
7444ms Password 6 Done
7458ms Password 5 Done
7464ms Password 4 Done
*/