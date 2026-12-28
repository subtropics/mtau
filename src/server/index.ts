import Fastify from "fastify";
import api from "./api.js";
import { PORT } from "./constants.js";

const fastify = Fastify({
    logger: true,
});

fastify.register(api, { prefix: "/api" });

fastify.listen({ port: PORT }, () => {
    console.log("We are on air, folks!");
});
