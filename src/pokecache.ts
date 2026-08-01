export type CacheEntry<T> = {
    createdAt: number;
    val: T;
}

export class Cache {
    #cache = new Map<string, CacheEntry<any>>();
    #reapIntervalId: NodeJS.Timeout | undefined = undefined;
    #interval: number;
    constructor(interval: number) {
        this.#interval = interval;
        this.#startReapLoop();
    };
    add<T>(key: string, val: T): void {
        this.#cache.set(key, {
            createdAt: Date.now(),
            val: val
        });
    };
    get<T>(key: string): T | undefined {
        return this.#cache.get(key)?.val;
    };
    #reap(): void {
        const minimumTime = Date.now() - this.#interval;
        for (let [key, value] of this.#cache) {
            if (value.createdAt < minimumTime)
                this.#cache.delete(key);
        }
    };
    #startReapLoop(): void {
        this.#reapIntervalId = setInterval(this.#reap.bind(this), this.#interval);
    };
    stopReapLoop(): void {
        clearInterval(this.#reapIntervalId);
        this.#reapIntervalId = undefined;
    };
}