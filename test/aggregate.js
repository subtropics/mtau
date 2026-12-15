import coles from "../dist/aggregators/coles.js";
import chemistWarehouse from "../dist/aggregators/chemistWarehouse.js";

const TO_TEST = [
    coles,
    chemistWarehouse,
];

for (let candidate of TO_TEST) {
    console.log(`Candidate: ${candidate.name} [${candidate.ticker}]`);

    console.log(JSON.stringify(await candidate.retrieve(), null, 4));
}
