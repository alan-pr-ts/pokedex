import * as z from "zod";
import { Cache } from "./pokecache.js";

export class PokeAPI {
    static locationSchema = z.object({
        name: z.string(),
        url: z.string()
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

    async fetchLocation(locationName: string): Promise<Location> {
        const location = this.#cache.get(locationName);
        const cachedLocation = PokeAPI.locationSchema.safeParse(location);

        if (cachedLocation.success)
            return cachedLocation.data;

        const shallowLocations = await this.fetchLocations("location-area");
        const locations = shallowLocations.results;

        for (const location of locations) {
          if (locationName === location.name)
              this.#cache.add(location.name, location);
              return location
        }

        return { name: "", url: "" };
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

