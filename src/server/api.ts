import type { FastifyInstance } from "fastify";
import { db } from "./state.js";

export default function (fastify: FastifyInstance, options: any) {
    fastify.get("/ping", async (request, reply) => {
        return "pong!";
    });

    fastify.get("/v1/latest", async (request, reply) => {
        if (db.latest === undefined) return reply.status(404).send({});
        return db.latest;
    });
}
