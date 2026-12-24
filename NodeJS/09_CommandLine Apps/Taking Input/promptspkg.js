
import pkg from "prompts";

const prompts = pkg.prompts

const name = prompts.text({message: "Enter your name: "})
const age = prompts.confirm({message: "Do you want to continue?"})