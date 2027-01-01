export enum AggregatorIdentifier {
    Coles = "coles",
    ChemistWarehouse = "chemistWarehouse",
    Officeworks = "officeworks",
    Target = "target",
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
