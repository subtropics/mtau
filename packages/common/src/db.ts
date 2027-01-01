import type { AggregatedDrinkByAggregator, AggregatedDrinkByDrink } from "./conciseTypes.js";

export interface DBPull {
    // timestamps
    start: number;
    end: number;

    data: DBSample[];
}

export interface DBSample {
    timestamp: number;

    byAggregator: AggregatedDrinkByAggregator;
    byDrink: AggregatedDrinkByDrink;
}
