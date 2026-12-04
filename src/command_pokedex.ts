import { State } from "./state.js";

export async function commandPokedex(state: State): Promise<void> {
    const pokedex: string[] = state.pokeApi.getAllPokedex();

    if (pokedex.length === 0) {
        console.log("Your Pokedex is empty.");
        return;
    }

    console.log("Your Pokedex:");

    for (const pokemon of pokedex) {
        console.log(`- ${pokemon}`);
    }
}
