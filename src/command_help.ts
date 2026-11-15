import { State } from "./state.js";

export function commandHelp(state: State): void {
    console.log("Welcome to the Pokedex!");
    console.log("Usage:\n");

    for (const cmd of Object.keys(state.commands)) {
        console.log(`${cmd}: ${state.commands[cmd].description}`);
    }
}
