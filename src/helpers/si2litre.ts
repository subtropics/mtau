export function si2litre(si: string): number {
    let value = parseFloat(si.replaceAll(/[^\d.]+/g, ""));
    if (si.toLowerCase().includes("ml")) value *= 0.001; // hacky solution
    return value;
}
