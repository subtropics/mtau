import { AggregatorIdentifier } from "./aggregators.js"
import { type AggregatedDrink, Drink } from "./drinks.js";

export type ParRec<K extends string, V> = Partial<Record<K, V>>;
export type AggregatedDrinkByAggregator = ParRec<
    AggregatorIdentifier,
    AggregatedDrink[]
>;
export type AggregatedDrinkByDrink = ParRec<
    Drink,
    ParRec<AggregatorIdentifier, AggregatedDrink[]>
>;
