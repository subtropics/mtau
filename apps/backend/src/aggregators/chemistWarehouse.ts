import {
    type AggregatedDrink,
    type Aggregator,
} from "../interfaces/aggregator.js";
import axios from "axios";
import { AggregatorIdentifier, Drink } from "@mtau/common";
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
                indexName: "prod_cwr-cw-au_products_en",
                params: "query=monster",
            },
        ],
    },
};

export default {
    id: AggregatorIdentifier.ChemistWarehouse,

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
        return (await axios.request(options)).data.results[0].hits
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
