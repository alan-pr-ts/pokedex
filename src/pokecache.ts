export class Cache {
    #cache: Map<string, CacheEntry<unknown>>;
    #interval: number;
    #reapIntervalId: NodeJS.Timeout | undefined;

    constructor(interval: number) {
        this.#cache = new Map<string, CacheEntry<unknown>>();
        this.#interval = interval;
        this.#reapIntervalId = setInterval(() => {
            this.#reap();
        }, interval);
    }

    add<T>(key: string, value: T): void {
        this.#cache.set(key, {
            createdAt: Date.now(),
            val: value
        });
    }

    get<T>(key: string): T | undefined {
        return this.#cache.get(key)?.val as T | undefined;
    }

    stopReapLoop() {
        clearInterval(this.#reapIntervalId);
        this.#reapIntervalId = undefined;
    }

    #reap() {
        for (const [key, entry] of this.#cache) {
            if (entry.createdAt <= Date.now() - this.#interval)
                this.#cache.delete(key);
        }
    }
}

export type CacheEntry<T> = {
    createdAt: number;
    val: T;
};
