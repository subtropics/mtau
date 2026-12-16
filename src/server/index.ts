import Fastify from "fastify";
import api from "./api.js";

const fastify = Fastify({
    logger: true,
});

fastify.register(api, { prefix: "/api" });

fastify.listen({ port: 3000 }, () => {
    console.log("We are on air, folks!");
});
