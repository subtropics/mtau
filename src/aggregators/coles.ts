import {
    type Aggregator,
    type AggregatedDrink,
    AggregatorIdentifier,
} from "../interfaces/aggregator.js";
import axios, { type AxiosResponse } from "axios";
import { Drink } from "../interfaces/drinks.js";
import { identify } from "../helpers/nameHeuristic.js";
import { randomUUID } from "crypto";
import { si2litre } from "../helpers/si2litre.js";

const API_URI = "https://www.coles.com.au/api/bff/products";
const BRAND = 610191092; // brand id for monster energy
const STORE_ID = 4461; // Petrie Tce, Brisbane City
const SUBSCRIPTION_KEY = "eae83861d1cd4de6bb9cd8a2cd6f041e"; // trust me bro

function headerBuilder() {
    return {
        "User-Agent": "Mozilla/5.0 Firefox/200", // lmao
        Accept: "application/json",

        // this rather stupid line owes itself its own explanation: for some
        // reason coles' security system will 'remember' some headers in order
        // to lock out machines requesting suspiciously. using the uuid here to
        // reduce collisions and such.
        "Accept-Language":
            "en-AU;" + randomUUID().substring(0, Math.ceil(Math.random() * 36)),

        "ocp-apim-subscription-key": SUBSCRIPTION_KEY,
    };
}

async function search(brand: number): Promise<AxiosResponse> {
    const req = () =>
        axios.get(`${API_URI}/search`, {
            params: {
                authenticated: false,
                excludeAds: true,
                filters: JSON.stringify([
                    { name: "Brand", values: [brand.toString()] },
                ]),
                sortBy: "salesDescending",
                start: 0,
                storeId: STORE_ID,
            },
            headers: headerBuilder(),
        });

    let result = await req();

    while (typeof result.data == "string") {
        console.log("[Coles] Search failed, retrying...");
        result = await req();
    }

    return result;
}

export default {
    name: "Coles",
    ticker: "COL",
    id: AggregatorIdentifier.Coles,

    async retrieve() {
        const request = await search(BRAND);

        return request.data.results
            .filter(
                (result: any) => identify(result.description) !== undefined, // keep identifiable monsters
            )
            .map(
                (result: any) =>
                    ({
                        drink: <Drink>identify(result.description),
                        price: result.pricing.now,
                        volume: si2litre(result.size),
                    }) satisfies AggregatedDrink,
            );
    },
} satisfies Aggregator;
