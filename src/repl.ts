import * as readline from 'node:readline';
import { stdin, stdout } from 'node:process';
import { initState } from './state.js';



export function cleanInput(input: string): string[] {
    return input.toLowerCase().split(" ").filter((str) => str.length > 0);
}

export function startREPL(): void {
    const state = initState();
    console.log("Welcome to the Pokedex!");
    state.interface.prompt();
    state.interface.on("line", async (input: string) => {
        const words = cleanInput(input);
        if (words.length === 0) {
            state.interface.prompt();
            return;
        }
        try {
            await state.commands[words[0]]?.callback(state, ...words.slice(1));
        } catch {
            console.log("Unknown command");
        }
        state.interface.prompt();
    })
}