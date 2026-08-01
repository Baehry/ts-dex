import { createInterface, type Interface } from "readline";
import { stdin, stdout } from 'node:process';
import * as commands from './commands.js';
import { PokeAPI } from "./pokeapi.js";
import { cp } from "node:fs";
import type { Pokemon } from "./pokeapi.js";

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>;
}

export type State = {
    interface: Interface;
    commands: Record<string, CLICommand>;
    api: PokeAPI;
    nextLocationsURL: string | null;
    prevLocationsURL: string | null;
    pokedex: Record<string, Pokemon>
}

export function initState(): State {
    return {
        interface: createInterface({
            input: stdin,
            output: stdout,
            prompt: "Pokedex > "
        }),
        commands: getCommands(),
        api: new PokeAPI(),
        nextLocationsURL: null,
        prevLocationsURL: null,
        pokedex: {}
    }
}


export function getCommands(): Record<string, CLICommand> {
    return {
        exit: {
            name: "exit",
            description: "Exit the Pokedex",
            callback: commands.exit,
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commands.help
        },
        map: {
            name: "map",
            description: "Shows a list of location areas. Each subsequent use shows the next list",
            callback: commands.map
        },
        mapb: {
            name: "mapb",
            description: "shows the previous list of location areas",
            callback: commands.mapb
        },
        explore: {
            name: "explore",
            description: "shows a list of available areas in a location",
            callback: commands.explore
        },
        catch: {
            name: "catch",
            description: "throws a pokeball at a pokemon",
            callback: commands.capture
        },
        inspect: {
            name: "inspect",
            description: "inspects a pokemon you caught",
            callback: commands.inspect
        },
        pokedex: {
            name: "pokedex",
            description: "shows a list of pokemon you caught",
            callback: commands.pokedex
        }
    };
}