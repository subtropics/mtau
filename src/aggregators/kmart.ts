// commented out because this is incomplete

// // hacky fucking shitty code ahead, not for the faint of heart.
// // I will say i told you so. Stop Reading

// // Why haven't you stopped reading

// // Please

// // Stop


// // This code has not been checked by the FDA for safe consumption. Continue at your own risk.

// import { randomUUID } from "crypto";
// // import type { Aggregator, AggregatedDrink } from "../interfaces/aggregator.js";
// import axios, { type AxiosResponse } from "axios";
// // import { identify } from "../helpers/nameHeuristic.js";
// // import { Drink } from "../interfaces/drinks.ts";
// // import { si2litre } from "../helpers/si2litre.js";

// // Kmart's search is hilariously bad and unreliable, it's filter seems to not make up its mind as to categories or brands of things. We cannot trust it. 
// // Kevin hates Kmart's search more than anybody else. He finds it unproductive.

// const NOT_SEARCH_RESULTS: Array<string> = new Array<string>(
//     "https://www.kmart.com.au/product/monster-energy-drink-ultra-strawberry-dreams-500ml-43833429/",
//     "https://www.kmart.com.au/product/monster-energy-drink-zero-ultra-500ml-43527052/",
//     "https://www.kmart.com.au/product/monster-energy-juice-mango-loco-500ml-43833436/",
//     "https://www.kmart.com.au/product/monster-energy-drink-original-500ml-43527045/"
// )
// function headerBuilder() {
//     return {
//         "User-Agent": "Mozilla/5.0 Firefox/200", // lmao
//         Accept: "text/html",
//         "Accept-Language": "en-AU;"
//     };
// }
// function test(

// ): Promise<AxiosResponse> {
//     return axios.get(String(NOT_SEARCH_RESULTS[0]), { // String() makes it happy
//         headers: headerBuilder(),
//     });
// }
// // test().then(resp=>{console.log(resp)})
