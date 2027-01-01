import { aggregateAndSave } from "../dist/server/aggregator.js";
import { NRG } from "../dist/server/nrg.js";
import { SAMPLES } from "../dist/server/constants.js";

let data = new NRG(SAMPLES);

if (data.contents.length > 0) {
    console.log("Clearing DB...");
    data.contents = [];
}

console.log("Creating samples...");

await aggregateAndSave(data, 1072915200); // 2004
await aggregateAndSave(data, 1262304000); // 2010
await aggregateAndSave(data, 1451606400); // 2016
await aggregateAndSave(data, 1640995200); // 2022

console.log("Testing pull...");

let results = data.pull(1293840000, 1609459200); // 2011 - 2021

console.assert(
    results.data.length == 2,
    "Pull result has incorrect length (n should be 2).",
    results,
);

console.assert(
    results.data[0]?.timestamp == 1262304000,
    "Pull result 0 timestamp incorrect.",
    results,
);

console.assert(
    results.data[1]?.timestamp == 1451606400,
    "Pull result 1 timestamp incorrect.",
    results,
);

console.log("Clearing DB...");
data.contents = [];
data.writeFile();

process.exit();
