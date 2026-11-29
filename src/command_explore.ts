import { PokeAPI } from "./pokeapi.js";
import { State } from "./state.js";

export async function commandExplore(state: State, ...areas: string[]): Promise<void> {
    if (areas.length === 0) {
        console.log("Please name at least one area.");
        return;
    }

    for (const area of areas) {
        const fetchedArea = await state.pokeApi.fetchLocation(area);

        if (fetchedArea === undefined)
            continue;

        console.log(`Exploring ${area}...`);

        if (fetchedArea.pokemon_encounters.length === 0) {
            console.log("No pokemons found.");
            continue;
        }

        console.log("Found Pokemon:");

        for (const encounter of fetchedArea.pokemon_encounters) {
            console.log(`- ${encounter.pokemon.name}`);
        }
    }
}
