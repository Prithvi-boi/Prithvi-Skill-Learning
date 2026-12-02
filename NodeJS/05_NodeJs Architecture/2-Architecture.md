
# NodeJs Architecture

Node.js uses a single-threaded, event-driven architecture that is designed to handle many connections at once, efficiently and without blocking the main thread.

This makes Node.js ideal for building scalable network applications, real-time apps, and APIs.

> Key Characteristics: Non-blocking I/O, event-driven, single-threaded with event loop, asynchronous execution

> Docs Link: https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick

<a href="https://www.youtube.com/watch?v=y0aTs56DJWk">
  <img src="https://img.youtube.com/vi/y0aTs56DJWk/hqdefault.jpg" width="400">
</a>

---

<a href="https://www.youtube.com/watch?v=_eJ6KAb56Gw&t=44s">
  <img src="https://img.youtube.com/vi/_eJ6KAb56Gw/hqdefault.jpg" width="400">
</a>

---

![NodeJs Architecture](image.png)

The architecture consists of:

- Requests
- Event Queue
- Event Loop
- Thread Pool
- I/O Polling
- External Resources

---

## 1. Requests

Requests are incoming tasks received by a Node.js application.

For example, a backend application might receive requests to:

- Read a file.
- Fetch data from a database.
- Perform calculations.

Node.js needs to handle these requests efficiently.

## 2. Event Queue

The Event Queue holds callbacks that are ready for execution.

When an asynchronous operation completes, its callback becomes ready and can be processed by the Event Loop.

**In simple words:** It helps manage callbacks waiting for execution.

> Note: This is a simplified representation. Node.js has multiple queues and different callback phases rather than one single universal queue.

## 3. Event Loop

The Event Loop is responsible for coordinating JavaScript execution and asynchronous callbacks.

Its responsibilities include:

- Executing JavaScript code on the main thread.
- Checking for callbacks ready to execute.
- Coordinating asynchronous operations.
- Executing callbacks when the main thread is available.

The Event Loop works with two major types of asynchronous operation handling:

1. Thread Pool
2. Non-Blocking I/O (I/O Polling)

# NodeJs Process

![NodeJs Process](image-1.png)

## Step 1: Initialize Program

```js
> node index.js
```
Node.js starts the application and initializes the environment required to execute your application.

This includes setting up the runtime, loading required internal components, and preparing the execution environment.


## Step 2: Execute Top-Level Code

> Node.js executes this synchronous code on the main thread.

```js
console.log('Hello world') // Nodejs: logs the text in terminal

const name = "Prithvi"; // Nodejs: store some text in variable 'name'

function greet() { // Nodejs: initialize and store greet function
    console.log("Hello", name);
}

setTimeout(() => {  // Nodejs: initialize setTimeout function
    console.log("Timer completed");
}, 0);

setImmediate(() => {  // Nodejs: initialize setimmediate function
    console.log('Hello from set immediate')
})

greet()
```

## Step 3: Require Modules

Node.js loads the modules required by your application.

```js
const fs = require("fs");
const http = require("http");
```

## Step 4: Register Event Callbacks

During execution, Node.js encounters asynchronous operations and registers their callbacks.

```js
setTimeout(() => {
    console.log("Timer completed");
}, 1000);

fs.readFile("data.txt", (err, data) => {
    console.log("File reading completed");
});
```

- The timer callback is registered.
- The file-reading operation is initiated.

> Registering a callback doesn't mean executing it immediately. The callbacks will execute later when their respective operations are ready.

---

## Step 5: Start Event Loop

After the initial synchronous execution.

Node.js enters the Event Loop to process pending **asynchronous work**.

---

## 1. Non-Blocking Operations (I/O Polling)

![I/O Pooling](image-3.png)

Not every asynchronous operation requires the Thread Pool.
Node.js also uses operating system mechanisms to handle asynchronous I/O operations.

These mechanisms allow Node.js to monitor I/O operations without blocking the main JavaScript thread.

### Examples

- Network communication.
- HTTP connections.
- Socket communication.

#### What is I/O Polling?

I/O Polling is a mechanism used to monitor I/O operations and identify when they are ready.

Examples of operating system mechanisms:

- `epoll` - Linux
- `kqueue` - BSD/macOS

### Code example:
```js
const fs = require('fs')

console.log('1. Top Level Code')

const name = "Prithvi"; 

function greet() { 
    console.log("2. Hello", name, "From Function");
}

setTimeout(() => {  // Expired Timer Callback
    console.log("3. set Timeout 1");
}, 0);

setTimeout(() => {  // this task was pending so the I/O pooling loops back again
    console.log("5. set Timeout 2");
}, 2*1000); 

setImmediate(() => { 
    console.log('4. set immediate')
})

fs.readFile('./NodeJS/05_NodeJs Architecture/Event loop Demo/fsfile.txt','utf-8',(err, result) => {
    console.log(result)
})

greet()
```

---

## 2. Thread Pool (Blocking Operations)

> Used For CPU-intensive Task (ex: reading a file using fs module)

The Thread Pool is a collection of worker threads provided by **Libuv**.

It handles certain operations in the background so that they don't block the main JavaScript thread.

> By default, the Libuv Thread Pool contains **4 threads**.
> The maximum number of threads in Node.js's libuv thread pool is **1024**

### Examples

- File System operations.
- Cryptographic operations.
- DNS lookup operations (`dns.lookup()`).

**Important:** CPU-intensive JavaScript calculations don't automatically move to the Thread Pool. They can block the Event Loop unless you explicitly use mechanisms such as Worker Threads.

### Code Example using 4 Threads
### Code Example using custom Threads

---
