import type { Aggregator, AggregatorIdentifier } from "../interfaces/aggregator.js";
import { assembleSample, type NRG } from "./nrg.js";
import type { Drink } from "../interfaces/drinks.js";

import coles from "../aggregators/coles.js";
import chemistWarehouse from "../aggregators/chemistWarehouse.js";
import officeworks from "../aggregators/officeworks.js";
import target from "../aggregators/target.js";
import type { AggregatedDrinkByAggregator } from "../helpers/conciseTypes.js";

const TO_AGGREGATE = [
    // coles,
    chemistWarehouse,
    target,
    officeworks,
];

export async function aggregateAndSave(data: NRG, date: number | undefined) {
    let results = Object.fromEntries(
        await Promise.all(
            TO_AGGREGATE.map(async (aggregator: Aggregator) => [
                aggregator.id,
                await aggregator.retrieve(),
            ]),
        ),
    ) satisfies AggregatedDrinkByAggregator;
    
    data.push(assembleSample(date ?? Math.floor(Date.now() / 1000), results));
}
