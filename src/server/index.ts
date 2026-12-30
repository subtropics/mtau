import Fastify from "fastify";
import api from "./api.js";
import { CLOUDFLARE, PORT } from "./constants.js";
import { checkAggregation } from "./aggregator.js";
import { log } from "./state.js";

const fastify = Fastify({
    logger: true,
});

export const logger = fastify.log;

await fastify.register(import("@fastify/rate-limit"), {
    keyGenerator: (request) =>
        <string | false>(CLOUDFLARE && request.headers["CF-Connecting-IP"]) ||
        request.ip,

    max: 2048,
    timeWindow: "1 hour",
});

fastify.register(api, { prefix: "/api" });

try {
    await fastify.listen({ port: PORT });
    logger.info("We are on air, folks!");

    // set up aggregator checks
    await checkAggregation();
} catch (error) {
    console.error(error);
}
