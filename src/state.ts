import { stdin, stdout } from "node:process";
import { createInterface, type Interface } from "node:readline";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMap, commandMapB } from "./command_map.js";
import { commandExplore } from "./command_explore.js";
import { PokeAPI } from "./pokeapi.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";

export type State = {
  rl: Interface;
  commands: Record<string, CLICommand>;
  pokeApi: PokeAPI;
  nextLocationsURL: number;
  prevLocationsURL: number;
};

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export function initState(): State {
  const rl = createInterface({
    input: stdin,
    output: stdout,
    prompt: "Pokedex > ",
  });

  const commands = getCommands();

  const state: State = {
    rl: rl,
    commands: commands,
    pokeApi: new PokeAPI(300_000),
    nextLocationsURL: 0,
    prevLocationsURL: -20,
  };

  return state;
}

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: commandExit,
    },
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    map: {
        name: "map",
        description: "It displays the names of 20 location areas in the Pokemon world. Each subsequent call to map should display the next 20 locations, and so on",
        callback: commandMap,
    },
    mapb: {
        name: "mapb",
        description: "It displays the names of 20 location areas in the Pokemon world. Each subsequent call to map should display the previous 20 locations, and so on",
        callback: commandMapB,
    },
    explore: {
        name: "explore",
        description: "It displays the pokemons in each area being explored. It takes multiple locations as parameters.",
        callback: commandExplore,
    },
    catch: {
        name: "catch",
        description: "Try to catch a Pokemon. It takes one Pokemon name as parameter.",
        callback: commandCatch,
    },
    inspect: {
        name: "inspect",
        description: "Inspects a pokemon details only if the Pokemon have been caught.",
        callback: commandInspect,
    },
    pokedex: {
        name: "pokedex",
        description: "List all your Pokemon from your Pokedex.",
        callback: commandPokedex,
    },
  };
}

