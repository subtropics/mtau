export function si2litre(si: string): number {
    let value = parseFloat(si.replaceAll(/[^\d.]+/g, ""));
    if (si.toLowerCase().includes("ml")) value *= 0.001; // hacky solution
    return value;
}

export function si2litreSpecial(si: string): number {
    let value = parseInt(<string>si.match(/(\d+)mL/)?.[0]) * 0.001; // what am i looking at
    let packs = parseInt(<string>si.toLowerCase().match(/(\d+) pack/)?.[0]);

    return packs ? value * packs : value;
}
