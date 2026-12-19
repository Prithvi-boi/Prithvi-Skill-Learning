
# HTTP Methods in Node.js

<a href="https://www.youtube.com/watch?v=kREAjKyPbSI&list=PLinedj3B30sDby4Al-i13hQJGQoRQDfPo&index=9">
  <img src="https://img.youtube.com/vi/kREAjKyPbSI/hqdefault.jpg" width="400">
</a>


## 1. What are HTTP Methods?

HTTP Methods (also called HTTP Verbs) define **what action a client wants to perform on a resource on the server.**

They are part of the HTTP protocol and are commonly used when building backend applications and REST APIs.

For example:
- Fetching user information.
- Creating a new account.
- Updating existing user details.
- Deleting a user account.

### Common HTTP Methods

| Method | Purpose | Operation |
|---|---|---|
| GET | Retrieve data | Read |
| POST | Send/Create data | Create |
| PUT | Replace existing data | Update |
| PATCH | Partially update data | Update |
| DELETE | Remove data | Delete |

---

## 2. Types of HTTP Methods

### 1. GET Method

<span style="color: #22c55e;"><b>Purpose: Retrieve or fetch data from the server.</b></span>

Examples:
- Fetch all users.
- Fetch a particular user.
- Get product details.

```javascript
app.get("/users", (req, res) => {
    res.send("Fetching all users");
});
```

**Important:** GET requests should not modify the server's data.

### 2. POST Method

<span style="color: #3b82f6;"><b>Purpose: Send data to the server, usually to create a new resource.</b></span>

Examples:
- Register a new user.
- Create a new product.
- Submit a form.

```javascript
app.post("/users", (req, res) => {

    const user = req.body;

    console.log(user);

    res.send("User created successfully");

});
```

Example request body:

```json
{
    "name": "Prithvi",
    "age": 20
}
```

**Important:** POST is commonly used when submitting new data to the backend.

### 3. PUT Method

<span style="color: #eab308;"><b>Purpose: Replace an existing resource with new data.</b></span>

Example:

Existing user:

```json
{
    "name": "Prithvi",
    "age": 20,
    "city": "Mumbai"
}
```

PUT request:

```json
{
    "name": "Prithvi",
    "age": 21,
    "city": "Pune"
}
```

Backend:

```javascript
app.put("/users/:id", (req, res) => {

    const id = req.params.id;

    res.send(`Replacing user ${id}`);

});
```

**Important:** PUT generally replaces the entire resource representation rather than modifying just one field.

### 4. PATCH Method

<span style="color: #eab308;"><b>Purpose: Partially update an existing resource.</b></span>

For example, suppose we only want to update the user's age.

PATCH request:

```json
{
    "age": 21
}
```

Backend:

```javascript
app.patch("/users/:id", (req, res) => {

    const id = req.params.id;

    const updatedData = req.body;

    res.send(`Updating user ${id}`);

});
```

**Important:** PATCH updates specific fields without requiring the entire resource.

### 5. DELETE Method

<span style="color: #ef4444;"><b>Purpose: Delete an existing resource from the server.</b></span>

Examples:
- Delete a user.
- Remove a product.
- Delete a post.

```javascript
app.delete("/users/:id", (req, res) => {

    const id = req.params.id;

    res.send(`Deleting user ${id}`);

});
```

---

## 3. HTTP Methods with a Real-Life Example

Imagine we are building a Student Management System.

We have a collection of students.

| HTTP Method | Endpoint | Operation |
|---|---|---|
| GET | `/students` | Get all students |
| GET | `/students/10` | Get student with ID 10 |
| POST | `/students` | Add a new student |
| PUT | `/students/10` | Replace student 10's details |
| PATCH | `/students/10` | Update specific details of student 10 |
| DELETE | `/students/10` | Delete student 10 |

---

## 4. Important Concepts

### 1. What is an Endpoint?

An endpoint is a URL through which a client communicates with a particular resource on the server.

Examples:

```text
GET     /users
POST    /users
PUT     /users/10
PATCH   /users/10
DELETE  /users/10
```

### 2. What is an API?

API stands for **Application Programming Interface**.

It allows two applications to communicate with each other.

For example, a React frontend communicates with a Node.js backend through APIs.

### 3. What is REST API?

REST stands for **Representational State Transfer**.

REST is an architectural style used to design APIs.

A REST API commonly uses HTTP methods such as GET, POST, PUT, PATCH and DELETE to perform operations on resources.

---

## 5. Difference Between PUT and PATCH

| PUT | PATCH |
|---|---|
| Replaces a resource | Partially updates a resource |
| Generally sends complete data | Sends only the fields to update |
| Idempotent | Can be idempotent depending on implementation |

### What is Idempotency?

An operation is idempotent if performing the same request multiple times produces the same intended result as performing it once.

HTTP method idempotency:

| Method | Idempotent? |
|---|---|
| GET | Yes |
| POST | No, generally |
| PUT | Yes |
| PATCH | Depends on implementation |
| DELETE | Yes |

---

## 6. Handling HTTP Methods in Node.js

Node.js provides a built-in `http` module that allows us to create an HTTP server and handle incoming requests without Express.js.

Example:

```javascript
import http from "node:http";

const server = http.createServer((req, res) => {

    if (req.method === "GET") {
        res.end("GET Request");
    }

    else if (req.method === "POST") {
        res.end("POST Request");
    }

    else if (req.method === "PUT") {
        res.end("PUT Request");
    }

    else if (req.method === "PATCH") {
        res.end("PATCH Request");
    }

    else if (req.method === "DELETE") {
        res.end("DELETE Request");
    }

});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});
```

### Understanding the Code

- `http.createServer()` creates an HTTP server.
- `req` represents the incoming request.
- `res` represents the outgoing response.
- `req.method` tells us which HTTP method the client used.
- `res.end()` sends the response and ends the response process.
- `server.listen(3000)` starts the server on port 3000.

<span style="color: #f59e0b;"><b>Note:</b></span> `app.get()`, `app.post()`, `app.put()` etc. are Express.js methods, not built-in Node.js HTTP methods.

---

## 7. Quick Revision

| Concept | Meaning |
|---|---|
| HTTP | Protocol for communication between client and server |
| GET | Retrieve data |
| POST | Create data |
| PUT | Replace data |
| PATCH | Partially update data |
| DELETE | Delete data |
| Endpoint | URL used to access a resource |
| API | Interface for communication between applications |
| REST API | API designed around REST architectural principles |
| Idempotency | Repeating an operation produces the same intended result |

---

<span style="color: #22c55e;"><b>Remember:</b></span> HTTP methods are not specific to Node.js. They are part of the HTTP protocol. Node.js provides ways to handle these methods on the backend.