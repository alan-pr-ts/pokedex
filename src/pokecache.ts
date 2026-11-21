export class Cache {
    #cache: Map<string, unknown>;

    constructor() {
        this.#cache = new Map<string, unknown>();
    }

    add<T>(key: string, value: T): void {
        this.#cache.set(key, value);
    }

    get<T>(key: string): T | undefined {
        return this.#cache.get(key) as T | undefined;
    }
}
