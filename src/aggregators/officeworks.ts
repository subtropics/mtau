import {
    AggregatorIdentifier,
    type AggregatedDrink,
    type Aggregator,
} from "../interfaces/aggregator.js";
import axios from "axios";
import { identify } from "../helpers/nameHeuristic.js";
import { Drink } from "../interfaces/drinks.js";
import { si2litreSpecial } from "../helpers/si2litre.js";

// i stole this from the insomnia code generator lmao
// and i stole the basis of this from chemistWarehouse.ts -lily
const options = {
    method: "POST",
    url: "https://k535caawve-3.algolianet.com/1/indexes/*/queries",
    params: {
        "x-algolia-agent":
            "Algolia for JavaScript (3.35.1); Browser (lite); react (16.14.0); react-instantsearch (5.7.0); JS Helper (2.28.1)",
    },
    headers: {
        "x-algolia-api-key": "ac21e96c6df6ec82f0021449ad7014d7",
        "x-algolia-application-id": "K535CAAWVE",
        Referer: "https://www.officeworks.com.au/",
    },
    data: {
        requests: [
            {
                indexName: "prod-product-wc-bestmatch-personal",
                params: 'facetFilters=[["brand:Monster Energy"]]',
            },
        ],
    },
};

export default {
    name: "Officeworks",
    ticker: "OFW",
    id: AggregatorIdentifier.Officeworks,

    async retrieve() {
        return (
            (await axios.request(options)).data.results[0].hits
                // .filter(
                //     (result: any) =>
                //         result.name.toLowerCase().includes("ml") &&
                //         result.unitsPerPack == 1,
                // )
                .filter((result: any) => identify(result.name) !== undefined)
                .map(
                    (result: any) =>
                        ({
                            drink: <Drink>identify(result.name),
                            price: result.price / 100, // price is in cents
                            volume: si2litreSpecial(result.name), // it just works!
                        }) satisfies AggregatedDrink,
                )
        );
    },
} satisfies Aggregator;
