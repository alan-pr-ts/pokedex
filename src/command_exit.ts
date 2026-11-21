import { exit } from "node:process";

export async function commandExit(): Promise<void> {
    console.log("Closing the Pokedex... Goodbye!");
    exit(0);
}

