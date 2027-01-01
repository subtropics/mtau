// goofy json file format

import { binarySearchClosestLTE } from "../helpers/binarySearch.js";
import { Drink } from "../interfaces/drinks.js";
import type {
    AggregatedDrinkByAggregator,
    AggregatedDrinkByDrink,
    ParRec,
} from "../helpers/conciseTypes.js";
import { readFileSync, writeFileSync, type PathLike } from "fs";
import type {
    AggregatedDrink,
    AggregatorIdentifier,
} from "../interfaces/aggregator.js";

// https://static.wikia.nocookie.net/henrystickmin/images/c/c1/NrG_Drink.png
export class NRG {
    path: PathLike;
    contents: NRGSample[];
    latest: NRGSample | undefined; // latest sample (saves DB searches)

    constructor(file: PathLike) {
        this.path = file;
        this.contents = this.readFile();
        this.latest = this.contents[this.contents.length - 1];
    }

    private readFile(): NRGSample[] {
        let data = readFileSync(this.path);
        return JSON.parse(data.toString()); // shitty but i like a good bodge
    }

    writeFile() {
        writeFileSync(this.path, JSON.stringify(this.contents));
    }

    pull(relevantStart: number, relevantEnd: number): NRGPull {
        let startIndex = Math.max(
            binarySearchClosestLTE(
                this.contents,
                (elem) => elem.timestamp,
                relevantStart,
            ),
            0,
        );

        let endIndex = binarySearchClosestLTE(
            this.contents,
            (elem) => elem.timestamp,
            relevantEnd,
        );

        if (endIndex < 0) {
            // no searchable results

            return {
                start: 0,
                end: 0,

                data: [],
            };
        }

        return {
            start: this.contents[startIndex]!.timestamp,
            end: this.contents[endIndex]!.timestamp,

            data: this.contents.slice(startIndex, endIndex + 1),
        };
    }

    push(sample: NRGSample) {
        this.contents.push(sample);
        this.writeFile();

        this.latest = sample;
    }
}

export function assembleSample(
    timestamp: number,
    byAggregator: AggregatedDrinkByAggregator,
): NRGSample {
    let byDrink: AggregatedDrinkByDrink = {};

    for (let [aggregate, drinks] of Object.entries(byAggregator)) {
        for (let drink of drinks) {
            ((byDrink[drink.drink] ??= {})[<AggregatorIdentifier>aggregate] ??=
                []).push(drink);
        }
    }

    return { timestamp, byAggregator, byDrink };
}

interface NRGPull {
    // timestamps
    start: number;
    end: number;

    data: NRGSample[];
}

interface NRGSample {
    timestamp: number;

    byAggregator: AggregatedDrinkByAggregator;
    byDrink: AggregatedDrinkByDrink;
}
