import type {
    AggregatedDrink,
    AggregatorIdentifier,
} from "../interfaces/aggregator.js";
import { Drink } from "../interfaces/drinks.js";

export type ParRec<K extends string, V> = Partial<Record<K, V>>;
export type AggregatedDrinkByAggregator = ParRec<
    AggregatorIdentifier,
    AggregatedDrink[]
>;
export type AggregatedDrinkByDrink = ParRec<
    Drink,
    ParRec<AggregatorIdentifier, AggregatedDrink[]>
>;
