// My Target code is likely to be no better
// Wait no never mind
// wow this is somewhat polished
// shocketh
// This code has not been checked by the FDA for safe consumption. Continue at your own risk.

import {
    type Aggregator,
    type AggregatedDrink,
    AggregatorIdentifier,
} from "../interfaces/aggregator.js";
import axios from "axios";
import { Drink } from "../interfaces/drinks.js";
import { identify } from "../helpers/nameHeuristic.js";
import { si2litre } from "../helpers/si2litre.js";

export default {
    name: "Target",
    ticker: "TRG",
    id: AggregatorIdentifier.Target,

    async retrieve() {
        return (
            await axios.get("https://ac.cnstrc.com/search/Monster%20Energy", {
                params: {
                    key: "key_kWcXakjuyHSxpu75",
                    "filters[group_id]": "W1777681",
                    variations_map: JSON.stringify({
                        values: {
                            price: {
                                aggregation: "min",
                                field: "data.price",
                            },
                        },
                        dtype: "array",
                    }),
                },
            })
        ).data.response.results
            .filter((result: any) => result.value.startsWith("Monster Energy"))
            .map(
                (result: any) =>
                    ({
                        drink: <Drink>identify(result.value),
                        price: result.data.price, // price is in dollars
                        volume: si2litre(result.value), // it just works!
                    }) satisfies AggregatedDrink,
            );
    },
} satisfies Aggregator;
