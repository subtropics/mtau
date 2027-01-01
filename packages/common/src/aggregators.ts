import type { AggregatedDrink } from "./drinks.js";

export enum AggregatorIdentifier {
    Coles = "coles",
    ChemistWarehouse = "chemistWarehouse",
    Officeworks = "officeworks",
    Target = "target",
}

export interface Aggregator {
    id: AggregatorIdentifier;

    /** retrieval function */
    retrieve: () => Promise<AggregatedDrink[]>;
}

export interface AggregatorInfo {
    name: string;
    ticker: string;
}

export const aggregators: Record<AggregatorIdentifier, AggregatorInfo> = {
    [AggregatorIdentifier.Coles]: {
        name: "Coles",
        ticker: "COL",
    },
    [AggregatorIdentifier.ChemistWarehouse]: {
        name: "Chemist Warehouse",
        ticker: "CWH",
    },
    [AggregatorIdentifier.Officeworks]: {
        name: "Officeworks",
        ticker: "OFW",
    },
    [AggregatorIdentifier.Target]: {
        name: "Target",
        ticker: "TGT",
    },
};
