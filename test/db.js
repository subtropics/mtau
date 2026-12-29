import { aggregateAndSave } from "../dist/server/aggregator.js";
import { NRG } from "../dist/server/nrg.js";
import { SAMPLES } from "../dist/server/constants.js";

let data = new NRG(SAMPLES);

if (data.contents.length > 0) {
    console.log("Deleting DB...");
    data.contents = [];
}

console.log("Creating sample...");
await aggregateAndSave(data);

console.log("Testing pull...");
let results = data.pull(946684800, 1861920000); // 2000 - 2029
console.log(results);