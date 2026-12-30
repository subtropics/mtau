import Fastify from "fastify";
import api from "./api.js";
import { CLOUDFLARE, PORT } from "./constants.js";

const fastify = Fastify({
    logger: true,
});

await fastify.register(import("@fastify/rate-limit"), {
    keyGenerator: (request) =>
        <string | false>(CLOUDFLARE && request.headers["CF-Connecting-IP"]) || request.ip,

    max: 4096,
    timeWindow: "1 hour",
});

fastify.register(api, { prefix: "/api" });

fastify.listen({ port: PORT }, () => {
    console.log("We are on air, folks!");
});
