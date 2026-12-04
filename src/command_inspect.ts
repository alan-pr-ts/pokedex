import { Pokemon } from "./pokeapi.js";
import { State } from "./state.js";

export async function commandInspect(state: State, ...args: string[]): Promise<void> {
    if (args.length === 0) {
        console.log("Name at least one Pokemon.")
        return;
    }

    const names: string[] = args;

    for (const name of names) {
        const pokemon: Pokemon | undefined = state.pokeApi.getFromPokedex(name);

        if (!pokemon) {
            console.log(`You have not caught ${name}.`);
            return;
        }

        console.log(`Name: ${name}`);
        console.log(`Height: ${pokemon.height}`);
        console.log(`Weight: ${pokemon.weight}`);
        console.log(`Stats:`);

        for (const stat of pokemon.stats) {
            console.log(`  -${stat.stat.name}: ${stat.base_stat}`);
        }

        console.log("Types:");

        for (const type of pokemon.types) {
            console.log(`  - ${type.type.name}`);
        }

        console.log();
    }
}
