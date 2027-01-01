import type {
    Aggregator,
    AggregatorIdentifier,
} from "../interfaces/aggregator.js";
import { assembleSample, type NRG } from "./nrg.js";
import type { Drink } from "../interfaces/drinks.js";

import coles from "../aggregators/coles.js";
import chemistWarehouse from "../aggregators/chemistWarehouse.js";
import officeworks from "../aggregators/officeworks.js";
import target from "../aggregators/target.js";
import type { AggregatedDrinkByAggregator } from "../helpers/conciseTypes.js";
import { db } from "./state.js";
import { logger } from "./constants.js";

const TO_AGGREGATE = [
    // coles,
    chemistWarehouse,
    target,
    officeworks,
];

export async function aggregateAndSave(data: NRG, date?: number) {
    let results = Object.fromEntries(
        await Promise.all(
            TO_AGGREGATE.map(async (aggregator: Aggregator) => [
                aggregator.id,
                await aggregator.retrieve(),
            ]),
        ),
    ) satisfies AggregatedDrinkByAggregator;

    data.push(assembleSample(date ?? Math.floor(Date.now() / 1000), results));
}

export async function checkAggregation() {
    const checkPeriod = 6 * 3600; // 6 hours
    let timestamp = Math.floor(Date.now() / 1000);

    if (db.latest === undefined) {
        logger.info("Collecting first sample...");
        await aggregateAndSave(db);
        logger.info("Sample collected.");

        setTimeout(checkAggregation, checkPeriod * 1000);
    } else {
        let timeDifference = timestamp - db.latest!.timestamp;

        if (timeDifference >= checkPeriod) {
            logger.info(
                `Last aggregation done ${Math.floor(timeDifference / 3600)} hours ago. Collecting new sample...`,
            );

            await aggregateAndSave(db);

            logger.info("Sample collected.");
        }

        setTimeout(
            checkAggregation,
            (db.latest.timestamp + checkPeriod - timestamp) * 1000,
        ); // check in later
    }

    logger.info(
        `${((db.latest!.timestamp + checkPeriod - timestamp) / 3600).toFixed(2)} hours until next aggregation.`,
    );
}
