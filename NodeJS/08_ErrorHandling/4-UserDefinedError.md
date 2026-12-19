# User-Defined Errors in Node.js

## 1. What are User-Defined Errors?

**User-Defined Errors** are custom errors explicitly created by developers to handle application-specific situations.

JavaScript provides a built-in `Error` class that we can use to create our own errors.

Unlike standard JavaScript errors, which occur due to invalid operations, user-defined errors are created when a particular application condition is not satisfied.

**Examples:**
- Insufficient bank account balance.
- Invalid login credentials.
- User does not have permission to access a resource.
- Age does not meet the minimum requirement.
- Requested product is out of stock.

> 🟦 **Remember:** User-defined errors allow developers to define their own error messages and conditions. 

> User-defined errors help maintain application reliability by stopping invalid operations when specific conditions are not met and allowing developers to handle those situations appropriately.

---

## 2. Creating User-Defined Errors

We can create custom errors using the `Error` class and the `throw` keyword.

### Syntax

```js
throw new Error("Your custom error message");
```

- `throw`: Used to manually generate an error.
- `new Error()`: Creates an Error object.
- Message: Describes why the error occurred.

### Example

```js
function withdraw(amount) {

    if (amount > 5000) {
        throw new Error("Withdrawal limit exceeded!");
    }

    console.log("Withdrawal successful!");
}

try {

    withdraw(6000);

} catch (error) {

    console.log(error.message);

}
```

**Output:**

```text
Withdrawal limit exceeded!
```

**Explanation:**

1. The `withdraw()` function receives an amount.
2. It checks whether the amount exceeds 5000.
3. If the condition is true, `throw` generates an error.
4. The `catch` block catches the error.
5. The error message is displayed.

---

## 3. Creating Custom Error Classes

Instead of directly using the built-in `Error` class, we can create our own error classes using `extends`.

This is useful when we want different types of application-specific errors.

### Syntax

```js
class CustomError extends Error {

    constructor(message) {
        super(message);
        this.name = "CustomError";
    }

}
```

**Explanation:**

| Keyword | Purpose |
|---|---|
| `class` | Defines a custom error class. |
| `extends Error` | Inherits properties and methods from the built-in Error class. |
| `constructor()` | Initializes the custom error. |
| `super(message)` | Calls the parent Error constructor. |
| `this.name` | Sets the custom error name. |

### Example

```js
class InsufficientBalanceError extends Error {

    constructor(message) {
        super(message);
        this.name = "InsufficientBalanceError";
    }

}

function withdraw(balance, amount) {

    if (amount > balance) {
        throw new InsufficientBalanceError(
            "Insufficient account balance!"
        );
    }

    console.log("Withdrawal successful!");
}

try {

    withdraw(2000, 5000);

} catch (error) {

    console.log("Error Name:", error.name);
    console.log("Error Message:", error.message);

}
```

**Output:**

```text
Error Name: InsufficientBalanceError
Error Message: Insufficient account balance!
```

---

## 4. Handling Different Custom Errors

We can create multiple custom error classes and handle them separately using `instanceof`.

### Example

```js
class InvalidAgeError extends Error {

    constructor(message) {
        super(message);
        this.name = "InvalidAgeError";
    }

}

class InvalidNameError extends Error {

    constructor(message) {
        super(message);
        this.name = "InvalidNameError";
    }

}

function registerUser(name, age) {

    if (!name) {
        throw new InvalidNameError("Name is required!");
    }

    if (age < 18) {
        throw new InvalidAgeError("Age must be 18 or above!");
    }

    console.log("Registration successful!");
}

try {

    registerUser("Prithvi", 16);

} catch (error) {

    if (error instanceof InvalidAgeError) {
        console.log("Age Error:", error.message);
    }

    else if (error instanceof InvalidNameError) {
        console.log("Name Error:", error.message);
    }

    else {
        console.log("Unknown Error:", error.message);
    }

}
```

**Output:**

```text
Age Error: Age must be 18 or above!
```

**Explanation:**

- We created two custom error classes.
- Each class represents a different application error.
- The `throw` keyword generates the appropriate error.
- `instanceof` identifies which custom error occurred.
- We handle each error separately.

---

## 5. Important Properties of Custom Errors

Custom error classes inherit useful properties from the built-in `Error` class.

| Property | Description |
|---|---|
| `error.name` | Name of the error. |
| `error.message` | Custom error message. |
| `error.stack` | Stack trace showing where the error occurred. |

We can also add our own properties to custom error classes.

### Example

```js
class ValidationError extends Error {

    constructor(message, field) {

        super(message);

        this.name = "ValidationError";
        this.field = field;

    }

}

try {

    throw new ValidationError(
        "Invalid email address!",
        "email"
    );

} catch (error) {

    console.log(error.name);
    console.log(error.message);
    console.log(error.field);

}
```

**Output:**

```text
ValidationError
Invalid email address!
email
```

---

## 6. When Should We Use User-Defined Errors?

| Situation | Custom Error |
|---|---|
| Insufficient account balance | `InsufficientBalanceError` |
| Invalid login credentials | `AuthenticationError` |
| Invalid user input | `ValidationError` |
| Unauthorized access | `AuthorizationError` |
| Product unavailable | `OutOfStockError` |

Custom errors make applications easier to debug, maintain, and understand.
