import type { FastifyInstance, FastifyRequest } from "fastify";
import { db } from "./state.js";

export default function (fastify: FastifyInstance, options: any) {
    fastify.get("/v1/latest", async (request, reply) => {
        if (db.latest === undefined) return reply.status(404).send({});
        return db.latest;
    });

    fastify.get(
        "/v1/region",
        {
            config: { rateLimit: { max: 512, timeWindow: "1 hour" } },
            schema: {
                querystring: {
                    type: "object",
                    properties: {
                        start: { type: "integer" },
                        end: { type: "integer" },
                    },
                    required: ["start", "end"],
                },
            },
        },
        async (
            request: FastifyRequest<{
                Querystring: { start: number; end: number };
            }>,
            reply,
        ) => {
            return db.pull(request.query.start, request.query.end);
        },
    );
}
