import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  cache: Cache;
  constructor() {
    this.cache = new Cache(60000);
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL || (PokeAPI.baseURL + '/location-area');
    return await this.#fetchItems<ShallowLocations>(url);
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = PokeAPI.baseURL + '/location-area/' + locationName;
    return await this.#fetchItems<Location>(url);
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const url = PokeAPI.baseURL + '/pokemon/' + pokemonName;
    return await this.#fetchItems<Pokemon>(url);
  }

  async #fetchItems<T>(url: string): Promise<T> {
    const cacheItem = this.cache.get<T>(url)
    if (cacheItem)
        return cacheItem;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    const result = await response.json();
    this.cache.add(url, cacheItem);
    return result;
  }
}

export type NamedResource = {
    name: string;
    url: string;
}

export type Name = {
    name: string;
    language: NamedResource;
}

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: NamedResource[];
};

export type Location = {
  id: number;
  name: string;
  game_index: number;
  encounter_method_rates: {
    encounter_method: NamedResource;
    version_details: {
        rate: number;
        version: NamedResource;
    }[];
  }[];
  location: NamedResource;
  names: Name[];
  pokemon_encounters: {
    pokemon: NamedResource;
    version_details: {
        version: NamedResource;
        max_chance: number;
        encounter_details: {
            min_level: number;
            max_level: number;
            condition_values: NamedResource;
            chance: number;
            method: NamedResource;
        }[];
    }[];
  }[];
};

export type Pokemon = {
    id: number;
    name: string;
    base_experience: number;
    height: number;
    is_default: boolean;
    order: number;
    weight: number;
    abilities: {
        is_hidden: boolean;
        slot: number;
        ability: NamedResource;
    }[];
    forms: NamedResource[];
    game_indices: {
        game_index: number;
        version: NamedResource;
    }[];
    held_items: {
        item: NamedResource;
        version_details: {
            version: NamedResource;
            rarity: number;
        }[];
    }[];
    location_area_encounters: string;
    moves: {
        move: NamedResource;
        version_group_details: {
            move_learn_method: NamedResource;
            version_group: NamedResource;
            level_learned_at: number;
            order: number;
        }[];
    }[];
    past_types: {
        generation: NamedResource;
        types: {
            slot: number;
            type: NamedResource;
        }[];
    }[];
    past_abilities: {
        generation: NamedResource;
        abilities: {
            is_hidden: boolean;
            slot: number;
            ability: NamedResource;
        }[];
    }[];
    past_stats: {
        generation: NamedResource;
        stats: {
            stat: NamedResource;
            effort: number;
            base_stat: number;
        }[];
    }[];
    sprites: {
        front_default: string;
        front_shiny: string;
        front_female: string;
        front_shiny_female: string;
        back_default: string;
        back_shiny: string;
        back_female: string;
        back_shiny_female: string;
    };
    cries: {
        latest: string;
        legacy: string;
    };
    species: NamedResource;
    stats: {
        stat: NamedResource;
        effort: number;
        base_stat: number;
    }[];
    types: {
        slot: number;
        type: NamedResource;
    }[];
}