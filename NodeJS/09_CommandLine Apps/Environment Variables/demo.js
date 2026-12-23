const process = require("process");
require("dotenv").config({path: "./myVariables.env"})
// process.env.PRITHVI = "Hello"

console.log(process.env.APP_NAME);