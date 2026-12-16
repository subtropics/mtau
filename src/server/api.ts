import type { FastifyInstance } from "fastify";

export default function (fastify: FastifyInstance, options: any) {
    fastify.get("/ping", async (request, reply) => {
        return "pong!";
    });
}