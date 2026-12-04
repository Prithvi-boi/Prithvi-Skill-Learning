
const http = require("http")
const fs = require("fs")

const myServer = http.createServer((request, response) => {
    // console.log("New Request Received")
    const log = `${Date.now()} - New Request Received - ${request.url}\n`
    console.log(request.headers)
    fs.appendFile("log.txt",log, (error , data) => {
        switch (request.url) {
            case "/":
                response.end("Home page")
                break;

            case "/about":
                response.end("I am Prithvi Beldar")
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