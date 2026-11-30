import { Pokemon } from "./pokeapi.js";
import { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]): Promise<void> {
    if (args.length !== 1) {
        console.log("You need to name one Pokemon.")
        return;
    }

    const pokemon: Pokemon | undefined = await state.pokeApi.catchPokemon(args[0]);

    if (!pokemon)
        return;

    const name: string = pokemon.name;
    const power: number = pokemon.base_experience / 10 * 1.5;
    const randomNumber: number = Math.random() * 100;
    const catchChance: boolean = randomNumber > power && (100 - power) > randomNumber;

    console.log(`Throwing a Pokeball at ${name}...`);

    if (catchChance) {
        console.log(`${name} was caught!`);
        state.pokeApi.addToPokedex(pokemon);
    } else {
        console.log(`${name} escaped!`);
    }
}

