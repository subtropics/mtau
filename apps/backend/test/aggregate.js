import coles from "../dist/aggregators/coles.js";
import chemistWarehouse from "../dist/aggregators/chemistWarehouse.js";
import officeworks from "../dist/aggregators/officeworks.js";
import target from "../dist/aggregators/target.js";
import { aggregators } from "@mtau/common";

const TO_TEST = [
    // coles,
    chemistWarehouse,
    target,
    officeworks,
];


for (let candidate of TO_TEST) {
    console.log(`Candidate: ${aggregators[candidate.id].name} [${aggregators[candidate.id].ticker}]`);

    console.log(JSON.stringify(await candidate.retrieve(), null, 4));
}
