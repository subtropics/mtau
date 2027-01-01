import type { Drink } from "./drinks.js";

export interface AggregatedDrink {
    drink: Drink;
    price: number;
    volume: number; // in litres
}

export interface Aggregator {
    /** name of aggregator */
    name: string;

    /** funny ticker id for graphs or whatever */
    ticker: string;

    id: AggregatorIdentifier;

    /** retrieval function */
    retrieve: () => Promise<AggregatedDrink[]>;
}

export enum AggregatorIdentifier {
    Coles = "coles",
    ChemistWarehouse = "chemistWarehouse",
    Officeworks = "officeworks",
    Target = "target",
}
