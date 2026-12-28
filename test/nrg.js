import { aggregateAndSave } from "../dist/server/aggregator.js";
import { NRG } from "../dist/server/nrg.js";
import { SAMPLES } from "../dist/server/constants.js";

let data = new NRG(SAMPLES);

await aggregateAndSave(data);
