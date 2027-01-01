import type { AggregatedDrinkByAggregator, AggregatedDrinkByDrink } from "./conciseTypes.js";

export interface NRGPull {
    // timestamps
    start: number;
    end: number;

    data: NRGSample[];
}

export interface NRGSample {
    timestamp: number;

    byAggregator: AggregatedDrinkByAggregator;
    byDrink: AggregatedDrinkByDrink;
}
