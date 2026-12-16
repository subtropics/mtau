/*
heuristic system that identifies monster flavours from their names
*/

import { sourceMapsEnabled } from "process";
import { Drink } from "../interfaces/drinks.js";

interface DrinkInfo {
    id: Drink;
    heur: string[];
}

/*
notes for reference
- drinks higher up on the list take precedence
- put drinks with a unique heur in the section before the separator
- a drink is classified if the string in heur is present in an identifier found
via aggregator
*/
export const DRINK_LIST = [
    { id: Drink.JuiceAussieLemonade, heur: ["aussie", "lemonade"] },
    { id: Drink.JuiceBadApple, heur: ["bad apple"] },
    { id: Drink.JuiceMangoLoco, heur: ["mango", "loco"] },
    { id: Drink.JuicePapillon, heur: ["papillon"] },
    { id: Drink.JuiceRioPunch, heur: ["rio punch"] },
    { id: Drink.LandoNorris, heur: ["lando", "norris"] },
    { id: Drink.UltraBlueHawaiian, heur: ["hawaiian"] },
    { id: Drink.UltraFantasyRubyRed, heur: ["fantasy"] },
    { id: Drink.UltraFiestaMango, heur: ["fiesta"] },
    { id: Drink.UltraParadise, heur: ["paradise"] },
    { id: Drink.UltraPeach, heur: ["peach", "keen"] },
    { id: Drink.UltraRosa, heur: ["rosa", "rosá"] },
    { id: Drink.UltraStrawberryDreams, heur: ["dreams"] },
    { id: Drink.UltraVice, heur: ["vice", "guava"] },
    { id: Drink.UltraViolet, heur: ["violet"] },

    { id: Drink.Ultra, heur: ["ultra"] },
    { id: Drink.MonsterZero, heur: ["zero"] },
    { id: Drink.Monster, heur: ["green"] },
] satisfies DrinkInfo[];

export function identify(source: string): Drink | undefined {
    console.log(source)
    for (let candidate of DRINK_LIST)
        for (let heuristic of candidate.heur)
            if (source.toLowerCase().includes(heuristic.toLowerCase()))
                return candidate.id;
}
