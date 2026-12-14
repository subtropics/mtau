import coles from "../dist/aggregators/coles.js";

const TO_TEST = [
    coles,
];

for (let candidate of TO_TEST) {
    console.log(`Candidate: ${candidate.name} [${candidate.ticker}]`);

    console.log(JSON.stringify(await candidate.retrieve(), null, 4));
}
