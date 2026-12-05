
const http = require("http")
const fs = require("fs")
const url = require("url")

const myServer = http.createServer((request, response) => {
    // console.log("New Request Received")
    if (request.url === "/favicon.ico") return response.end()
    const log = `${Date.now()} - New Request Received - ${request.url}\n`   
    const myurl = url.parse(request.url, true)
    console.log(myurl)
    console.log(request.headers)
    fs.appendFile("log.txt",log, (error , data) => {
        switch (myurl.pathname) {
            case "/":
                response.end("Home page")
                break;

            case "/about":
                const myUser = myurl.query.myName
                response.end(`Hello ${myUser}, From server..`)
                // response.end("I am Prithvi Beldar")
                break;
        
            default:
                response.end("404 not found!")
                break;
        }
    })
    // response.end("Hello from server Again")
})

// -- On browser : http://localhost:9867/
myServer.listen(9867, () =>{console.log("Server Started")})