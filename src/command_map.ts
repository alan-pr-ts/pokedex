import { State } from "./state.js";
import { ShallowLocations } from "./pokeapi.js";

export async function commandMap(state: State): Promise<void> {
    const shallowLocations: ShallowLocations = await state.pokeApi.listMap(state.nextLocationsURL);

    state.nextLocationsURL = ((state: State) => {
        if (shallowLocations.next === null)
            return state.nextLocationsURL;

        if (state.nextLocationsURL !== 0)
            state.prevLocationsURL = state.nextLocationsURL - 20;

        return state.nextLocationsURL + 20;
    })(state);
    console.log(`TEST: ${state.prevLocationsURL}`);
}

export async function commandMapB(state: State): Promise<void> {
    if (state.prevLocationsURL === -20) {
        console.log("You are on the first page.");
        return;
    }

    const shallowLocations: ShallowLocations = await state.pokeApi.listMap(state.prevLocationsURL);

    state.prevLocationsURL = ((state: State) => {
        if (shallowLocations.previous === null) {
            state.nextLocationsURL = 20;
            return -20;
        }

        state.nextLocationsURL -= 20;
        return state.prevLocationsURL - 20;
    })(state);
    console.log(`TEST: ${state.prevLocationsURL}`);
}

