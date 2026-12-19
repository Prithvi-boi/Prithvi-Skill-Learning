const fs = require("fs");

try {
    fs.readFileSync("unknown.txt", "utf-8");
} catch (error) {
    if (error.code == "ENOENT") {
        console.log("ENOENT is the error"); 
    }
    console.log("Name:", error.name);
    console.log("Message:", error.message);
    console.log("Code:", error.code);
    console.log("System Call:", error.syscall);
    console.log("Path:", error.path);
}

