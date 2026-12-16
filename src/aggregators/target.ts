// My Target code is likely to be no better
// Wait no never mind
// wow this is somewhat polished
// shocketh
// This code has not been checked by the FDA for safe consumption. Continue at your own risk.

import type { Aggregator, AggregatedDrink } from "../interfaces/aggregator.js";
import axios, { type AxiosResponse } from "axios";
import { identify } from "../helpers/nameHeuristic.js";
import { Drink } from "../interfaces/drinks.js";
import { si2litre } from "../helpers/si2litre.js";

function headerBuilder() {
    return {
        "User-Agent": "Mozilla/5.0 Firefox/200", // lmao
        Accept: "text/html",
        "Accept-Language": "en-AU;",
    };
}

export default {
    name: "Target",
    ticker: "TRG",
    async retrieve() {
        return (
            await axios.get(
                "https://ac.cnstrc.com/search/Monster%20Energy?c=ciojs-client-2.37.2&key=key_kWcXakjuyHSxpu75&i=6f84a817-b9af-48d7-aa1c-7e51732ce870&s=1&page=1&num_results_per_page=48&filters%5Bstockpots%5D=NSW-All-Non-Express&filters%5Bstockpots%5D=COMING_SOON&filters%5Bgroup_id%5D=W1777681&sort_by=relevance&sort_order=descending&variations_map=%7B%22group_by%22%3A%5B%7B%22name%22%3A%22colourvariantcode%22%2C%22field%22%3A%22data.colourvariantcode%22%7D%5D%2C%22values%22%3A%7B%22url%22%3A%7B%22aggregation%22%3A%22first%22%2C%22field%22%3A%22data.colourvarianturl%22%7D%2C%22instock%22%3A%7B%22aggregation%22%3A%22value_count%22%2C%22field%22%3A%22data.instock%22%2C%22value%22%3Atrue%7D%2C%22gridimage%22%3A%7B%22aggregation%22%3A%22first%22%2C%22field%22%3A%22data.gridimage%22%7D%2C%22thumbimage%22%3A%7B%22aggregation%22%3A%22first%22%2C%22field%22%3A%22data.thumbimage%22%7D%2C%22image_url%22%3A%7B%22aggregation%22%3A%22first%22%2C%22field%22%3A%22data.image_url%22%7D%2C%22swatchcolour%22%3A%7B%22aggregation%22%3A%22first%22%2C%22field%22%3A%22data.swatchcolour%22%7D%2C%22price%22%3A%7B%22aggregation%22%3A%22min%22%2C%22field%22%3A%22data.price%22%7D%2C%22maxprice%22%3A%7B%22aggregation%22%3A%22max%22%2C%22field%22%3A%22data.price%22%7D%2C%22onepassprice%22%3A%7B%22aggregation%22%3A%22min%22%2C%22field%22%3A%22data.onepassprice%22%7D%2C%22maxonepassprice%22%3A%7B%22aggregation%22%3A%22max%22%2C%22field%22%3A%22data.onepassprice%22%7D%2C%22wasprice%22%3A%7B%22aggregation%22%3A%22min%22%2C%22field%22%3A%22data.wasprice%22%7D%2C%22maxwasprice%22%3A%7B%22aggregation%22%3A%22max%22%2C%22field%22%3A%22data.wasprice%22%7D%2C%22colourvarianturl%22%3A%7B%22aggregation%22%3A%22first%22%2C%22field%22%3A%22data.colourvarianturl%22%7D%2C%22productdisplaytype%22%3A%7B%22aggregation%22%3A%22first%22%2C%22field%22%3A%22data.productdisplaytype%22%7D%2C%22normalsalestartdate%22%3A%7B%22aggregation%22%3A%22first%22%2C%22field%22%3A%22data.normalsalestartdate%22%7D%2C%22heroimage%22%3A%7B%22aggregation%22%3A%22first%22%2C%22field%22%3A%22data.heroimage%22%7D%7D%2C%22dtype%22%3A%22array%22%7D&_dt=1797402643119",
                {
                    // String() makes it happy
                    headers: headerBuilder(),
                },
            )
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
