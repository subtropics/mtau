import type { DBSample } from "@mtau/common";

export async function fetchLatest(): Promise<DBSample> {
    let req = await fetch("/api/v1/latest");
    return await req.json();
}