import { initState } from "./state.js";

export function cleanInput(input: string): string[] {
    const filteredInput = input.toLowerCase().split(' ').filter(word => word !== '');
    return filteredInput;
}

export async function startREPL(): Promise<void> {
    const state = initState();

    state.rl.prompt();
    state.rl.on("line", async input => {
        const words = cleanInput(input);

        if (words.length > 0) {
            const command = words[0];
            const args: string[] = words.slice(1) ?? [];

            if (command in state.commands) 
                await state.commands[command].callback(state, ...args);
            else
                console.log("Unknown command");

        }
        state.rl.prompt();
    })
}

