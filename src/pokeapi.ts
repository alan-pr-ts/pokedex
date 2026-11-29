import * as z from "zod";
import { Cache } from "./pokecache.js";

export class PokeAPI {
    static pokemonSchema = z.object({
        name: z.string(),
        url: z.string(),
    });

    static encounterSchema = z.object({
        pokemon: PokeAPI.pokemonSchema,
        version_details: z.array(
            z.object()
        ),
    });

    static locationSchema = z.object({
        id: z.number(),
        name: z.string(),
        game_index: z.number(),
        encounter_method_rates: z.array(
            z.object(),
        ),
        location: z.object(),
        names: z.array(
            z.object(),
        ),
        pokemon_encounters: z.array(
                PokeAPI.encounterSchema,
        ),
    });

    static shallowLocationsSchema = z.object({
        count: z.number(),
        next: z.string().nullable(),
        previous: z.string().nullable(),
        results: z.array(PokeAPI.locationSchema)
    });

    private static readonly baseURL = "https://pokeapi.co/api/v2";
    #cache: Cache;

    constructor(interval: number) {
        this.#cache = new Cache(interval);
    }

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        const resp = await fetch(
          `${PokeAPI.baseURL}/${pageURL}`, {
          method: "GET",
        });

        return resp.json();
    }

    async fetchLocation(locationName: string): Promise<Location | undefined> {
        const cached = PokeAPI.locationSchema.safeParse(await this.#cache.get(locationName));

        if (cached.success) 
            return cached.data;

        const resp = await fetch(
            `${PokeAPI.baseURL}/location-area/${locationName}`, {
            method: "GET",
        });

        const data = await resp.json();
        const parsedData = PokeAPI.locationSchema.safeParse(data);

        if (!parsedData.success) {
            console.log(`Location '${locationName}' not found.`);
            return undefined;
        }

        this.#cache.add(locationName, parsedData.data);

        return parsedData.data;
    }

    async listMap(this: PokeAPI, offset: number): Promise<ShallowLocations> {
        const key = offset.toString();
        const cached = PokeAPI.shallowLocationsSchema.safeParse(this.#cache.get(key));

        let shallowLocations: ShallowLocations;

        if (cached.success) {
            shallowLocations = cached.data;
        } else {
            shallowLocations = await this.fetchLocations(`location-area/?offset=${offset}&limit=20`);
            this.#cache.add(key, shallowLocations);
        }

        for (const location of shallowLocations.results) {
            console.log(location.name);
        }

        return shallowLocations;
    }

    closeCache() {
        this.#cache.stopReapLoop();
    }
}

export type ShallowLocations = z.infer<typeof PokeAPI.shallowLocationsSchema>;
export type Location = z.infer<typeof PokeAPI.locationSchema>;

