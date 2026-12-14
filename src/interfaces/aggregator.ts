import type { Drink } from "./drink.js";

export interface Aggregator {
    /** name of aggregator */
    name: string;

    /** funny ticker id for graphs or whatever */
    ticker: string;

    /** retrieval function */
    retrieve: () => Promise<Drink[]>;
}