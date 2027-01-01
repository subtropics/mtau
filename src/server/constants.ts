// makeshift dotenv, i guess?

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import Fastify from "fastify";
import { join } from "node:path";

export const PORT = 3000;
export const DATA_FOLDER = "serverData";
export const SAMPLES = join(DATA_FOLDER, "samples.nrg");
export const CLOUDFLARE = true; // use CF headers for ratelimit

if (!existsSync(DATA_FOLDER)) mkdirSync(DATA_FOLDER);
if (!existsSync(SAMPLES)) writeFileSync(SAMPLES, "[]");

export const fastify = Fastify({
    logger: true,
});

export const logger = fastify.log;
