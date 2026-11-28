import { State } from "./state.js";
import { exit } from "node:process";

export async function commandExit(state: State): Promise<void> {
    console.log("Closing the Pokedex... Goodbye!");
    state.pokeApi.closeCache();
    exit(0);
}

