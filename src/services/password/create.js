import chalk from "chalk";
import handler from "./handler.js";

async function createPassword() {
    console.log("Password created successfully!");
    const password = await handler();
    console.log("Generated password:", chalk.green(password));
}

export default createPassword;