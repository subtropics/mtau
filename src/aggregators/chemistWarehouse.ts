import axios from "axios";
import type { AggregatedDrink, Aggregator } from "../interfaces/aggregator.js";
import { Drink } from "../interfaces/drinks.js";
import { identify } from "../helpers/nameHeuristic.js";
import { si2litre } from "../helpers/si2litre.js";

// i stole this from the insomnia code generator lmao
const options = {
    method: "POST",
    url: "https://42np1v2i98-dsn.algolia.net/1/indexes/*/queries",
    params: {
        "x-algolia-agent":
            "Algolia for JavaScript (4.23.3); Browser; autocomplete-core (1.17.2); autocomplete-js (1.17.2)",
    },
    headers: {
        "x-algolia-api-key": "3ce54af79eae81a18144a7aa7ee10ec2",
        "x-algolia-application-id": "42NP1V2I98",
    },
    data: {
        requests: [
            {
                indexName: "prod_cwr-cw-au_products_en_query_suggestions",
                query: "monster",
                params: "",
            },
            {
                indexName: "prod_cwr-cw-au_products_en",
                params: "hitsPerPage=3&highlightPreTag=__aa-highlight__&highlightPostTag=__%2Faa-highlight__&query=monster&ruleContexts=%5B%22default%22%5D&clickAnalytics=true&analyticsTags=%5B%22search_box%22%2C%22global_search%22%2C%22suggested_products%22%5D",
            },
        ],
    },
};

export default {
    name: "Chemist Warehouse",
    ticker: "CWR",

    async retrieve() {
        /*
                                  ABSOLUTE LINQ
          ⢀ ⣠
        ⢀ ⣿⡂⢹⡇  ⣰⠄
        ⢸⡇⢸⣇⢸⣇ ⢀⣿                                                ⠾  ⣏ ⡆
        ⢸⣷⢸⣇⣸⣇ ⣾⠏                    ⢀⣀⣀⣀⣠⣀                      ⢲⣂ ⣿⡄⢸⡀⣤
        ⢠⣿⣿⣿⣿⣿⣿⠇                   ⢀⣾⣿⣿⣊⡝⠛⠙⠂⠄⠠      ⡀ ⠄ ⢀        ⠈⢿⣦⣼⣷⣼⣁⠼
        ⢸⣿⣿⣿⣿⣿⣿⣀⢀⣀⣀⡀              ⣰⣿⣿⣿⣿⡻⣥⢋⡔⡀    ⠂⠁ ⠄ ⠠ ⠂⢀ ⠐⠈ ⢀⠠⢀⣀⡀⠘⣿⡟⢿⣿⣿⣄
        ⠈⣿⣿⣿⣿⣿⣿⣿⠿⠋⠉               ⣿⣿⣿⣿⣿⣷⢯⣿⣾⡔     ⠂⢁⠠⠈⢀⠐ ⠂⡀⠂⠠⠈  ⠉⠁⠁⣀⣈⠧⠈⠻⣿⣿
         ⣿⣿⣟⢿⠿⠋                   ⢻⣿⡟⠛⠉⡉⢸⡉⠁⢀    ⠠⢁⠂⡐⢈ ⠂⡁⠂⠄⢁⠂⠄⠡⠈⠄⠂⠄⡈ ⠂⡁ ⢻⠇
         ⣿⣿⣿⡏                     ⠺⣿⡇⣤⡤⢔⡿⣇ ⢦    ⠐⣀⠂⡐⠠⢈⡐⠠⠁⠌⡀⠂⠌⠠⠁⡌⢐⠂⠔⡈⠆⣔⣠⣯
        ⠘⡟⣛⠋⠁                    ⠈⡇⣿⣿⠗⡲⠏⠟⠿ ⠈⠓   ⠡⡀⠆⣁⠢⢁⠤⠑⡨⠐⠤⠑⡨⠐⡡⠐⡌⢌⠒⡄⠈⠉⠁⠁
        ⠃⡜⡠                       ⠘⣼⣿⡟⢡⡿⠿⠷     ⢀⠱⣀⠣⢄⠢⡁⢆⠱⢠⠉⢆⠱⣀⠣⡐⠡⢌⠢⡘⠤⡁⠐⠒⠂⠂
        ⠐⠐⠁                      ⠂  ⢻⠸⣡⢶⣿⣟⡃ ⠘  ⢆⠡⢂⡜⢠⠃⡜⢠⢃⠦⣉⠦⡑⢢⡑⠬⡑⡌⢢⢑⠢⠅  ⡀
                              ⡀ ⠐ ⢁⡰⢸⠣⠉⠉⠋⠉    ⠈ ⠣⢡⠜⢢⠩⢔⢣⡘⢲⡐⠦⣙⠢⣌⠓⣌⠲⡡⢎⠥⠃
                  ⣰⣶⡶⠆⠁⠠⠁⠊⠐⠁⠈⠠⠄⠂⠉⠈⠖  ⠒⣶⢦⡁⠂        ⠘⠃⠁   ⠁⠈⠱⢌⠳⣌⠳⣌⢣⡕⢮⡘⡅
                  ⣿⠿⠃              ⠂  ⠏⠈                    ⠁⠘⡳⢬⠳⡜⢦⡹
                                             ⢀                ⠈⠉⠁⠋⠧⠹
                                          ⢀ ⠃⢈
        */
        return (await axios.request(options)).data.results[1].hits
            .filter(
                (result: any) =>
                    result.attributes["cwr-brand"].key == "monster",
            )
            .filter((result: any) => identify(result.name.en) !== undefined)
            .map(
                (result: any) =>
                    ({
                        drink: <Drink>identify(result.name.en),
                        price: result.prices.AUD.max / 100, // price is in cents
                        volume: si2litre(result.name.en), // it just works!
                    }) satisfies AggregatedDrink,
            );
    },
} satisfies Aggregator;
