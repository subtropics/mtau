import type { AggregatorIdentifier, Drink } from "@mtau/common";

export interface AggregatedDrink {
    drink: Drink;
    price: number;
    volume: number; // in litres
}

export interface Aggregator {
    id: AggregatorIdentifier;

    /** retrieval function */
    retrieve: () => Promise<AggregatedDrink[]>;
}
