import type { FastifyBaseLogger } from "fastify";
import { SAMPLES } from "./constants.js";
import { NRG } from "./nrg.js";

export const db = new NRG(SAMPLES);
export let log: FastifyBaseLogger;
