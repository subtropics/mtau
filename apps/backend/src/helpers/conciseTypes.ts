import type {
    AggregatedDrink,
} from "../interfaces/aggregator.js";
import { AggregatorIdentifier, Drink } from "@mtau/common";

export type ParRec<K extends string, V> = Partial<Record<K, V>>;
export type AggregatedDrinkByAggregator = ParRec<
    AggregatorIdentifier,
    AggregatedDrink[]
>;
export type AggregatedDrinkByDrink = ParRec<
    Drink,
    ParRec<AggregatorIdentifier, AggregatedDrink[]>
>;
