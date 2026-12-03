
// Function vs Emitters

import EventEmitter from "node:events";

const emitter = new EventEmitter();

// ----------------------

// functions : You have to call every function yourself.

function sendEmail() {
    console.log("Sending confirmation email...");
}

function updateInventory() {
    console.log("Updating inventory...");
}

function notifyAdmin() {
    console.log("Notifying admin...");
}

// User places an order
function placeOrder() {
    console.log("Order placed!");

    sendEmail();
    updateInventory();
    notifyAdmin();
}

placeOrder();

/*
Here, placeOrder() knows about all three functions.
If you want to add another action, you have to modify placeOrder().
*/

// ----------------------------------
console.log("\n")
// ----------------------------------

// Emitters

// Register listeners
emitter.on("orderPlaced", () => {
    console.log("Sending confirmation email...");
});

emitter.on("orderPlaced", () => {
    console.log("Updating inventory...");
});

emitter.on("orderPlaced", () => {
    console.log("Notifying admin...");
});

// User places an order
function placeOrder2() {
    console.log("Order placed!");

    emitter.emit("orderPlaced");
}

placeOrder2();

/*
placeOrder2() doesn't know anything about sending emails, updating inventory, or notifying admins.

It simply emits an event:
> emitter.emit("orderPlaced");

The registered listeners handle the rest.
*/

/*--------------------------------------------
You don't rewrite the event itself.
You register another listener for the same event using .on().
*/