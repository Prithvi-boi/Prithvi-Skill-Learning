
import { 
    input,
    password,
    number,
    checkbox
} from "@inquirer/prompts";

let username = await input({
    message: "Enter your username:"
})

let secretCode = await password({
    message: "Enter your password:",
    toggleMask: false,
    mask: "*",
    validate: (pass) => {
        if (pass == "#Prithvi9867") {
            return true;
        }
        return "Incorrect password"
    },
})

let age = await number({
    message: "Enter your age:",
    validate: (a) => {
        if (a > 0 && a >= 18) {
            return true
        }

        return "Invalid age"
    }
})

let language = await checkbox({
    message:"Select your programming language",
    choices: [
        {name:"Javascript", value:"JS"},
        {name:"Python", value:"PY"},
        {name:"C++", value:"C++"},
    ],
    required: true,
})


console.log(username);
console.log(secretCode);
console.log(age);
console.log(language);

