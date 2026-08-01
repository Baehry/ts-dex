import type { CLICommand } from "./state.js";
import type { State } from "./state.js";

export async function exit(state: State): Promise<void> {
    console.log("Closing the Pokedex... Goodbye!");
    state.interface.close();
    process.exit(0);
}

export async function help(state: State): Promise<void> {
    for (let command in state.commands)
        console.log(`${state.commands[command].name}: ${state.commands[command].description}`);
}

export async function map(state:  State): Promise<void> {
    const locations = await state.api.fetchLocations(state.nextLocationsURL ?? undefined);
    state.nextLocationsURL = locations.next;
    state.prevLocationsURL = locations.previous;
    for (let location of locations.results)
        console.log(location.name);
}

export async function mapb(state:  State): Promise<void> {
    if (!state.prevLocationsURL) {
        console.log("you're on the first page");
        return;
    }
    const locations = await state.api.fetchLocations(state.prevLocationsURL ?? undefined);
    state.nextLocationsURL = locations.next;
    state.prevLocationsURL = locations.previous;
    for (let location of locations.results)
        console.log(location.name);
}

export async function explore(state: State, location: string): Promise<void> {
    if (!location) {
        console.log("missing argument: location");
        return;
    }
    const locationObj = await state.api.fetchLocation(location);
    console.log(`Exploring ${location}...`);
    console.log("Found Pokemon:");
    for (let pokemon of locationObj.pokemon_encounters)
        console.log(' - ' + pokemon.pokemon.name);
}

export async function capture(state: State, pokemon: string): Promise<void> {
    if (!pokemon) {
        console.log("missing argument: pokemon");
        return;
    }
    console.log(`Throwing a Pokeball at ${pokemon}...`);
    const pokemonObj = await state.api.fetchPokemon(pokemon);
    const roll = Math.random() * 700;
    if (roll > pokemonObj.base_experience) {
        state.pokedex[pokemon] = pokemonObj;
        console.log(`congratulations! ${pokemon} was caught!`);
    } else {
        console.log(`Oh, no! ${pokemon} got away!`);
    }
}

export async function inspect(state: State, pokemon: string): Promise<void> {
    if (!pokemon) {
        console.log("missing argument: pokemon");
        return;
    }
    if (!(pokemon in state.pokedex)) {
        console.log("you have not caught that pokemon");
        return;
    }
    const pokemonObj = state.pokedex[pokemon];
    console.log(`Name: ${pokemonObj.name}`);
    console.log(`Height: ${pokemonObj.height}`);
    console.log(`Weight: ${pokemonObj.weight}`);
    console.log("Stats:");
    for (let stat of pokemonObj.stats)
        console.log(`  -${stat.stat.name}: ${stat.base_stat}`);
    console.log("Types:");
    for (let type of pokemonObj.types)
        console.log(`  - ${type.type.name}`);
}

export async function pokedex(state: State): Promise<void> {
    console.log("Your Pokedex:");
    for (let pokemon in state.pokedex) {
        console.log(` - ${pokemon}`);
    }
}