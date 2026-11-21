export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";

    constructor() {}

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
      const resp = await fetch(
          `${PokeAPI.baseURL}/${pageURL}`, {
          method: "GET",
      });

      return resp.json();
    }

    async fetchLocation(locationName: string): Promise<Location> {
      const shallowLocations = await this.fetchLocations("location-area");
      const locations = shallowLocations.results;

      for (const location of locations) {
          if (locationName === location.name)
              return location
      }

      return { name: "", url: "" };
    }

    async listMap(this: PokeAPI, offset: number): Promise<ShallowLocations> {
        const shallowLocations = await this.fetchLocations(`location-area/?offset=${offset}&limit=20`);
        const locations = shallowLocations.results;
    
        for (const location of locations) {
            console.log(location.name);
        }

        return shallowLocations;
    }
}


export type ShallowLocations = {
    count: number;
    next: string | null;
    previous: string | null;
    results: Location[];
};

export type Location = {
    name: string;
    url: string;
};
