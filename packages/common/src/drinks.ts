export enum Drink {
    JuiceAussieLemonade = "juice-aussie-lemonade",
    JuiceBadApple = "bad-apple",
    JuiceMangoLoco = "juice-mango-loco",
    JuicePapillon = "juice-papillon",
    JuiceRioPunch = "juice-rio-punch",
    LandoNorris = "lando-norris",
    Monster = "monster",
    MonsterZero = "monster-zero",
    Ultra = "ultra",
    UltraBlueHawaiian = "ultra-blue-hawaiian",
    UltraFantasyRubyRed = "ultra-fantasy-ruby-red",
    UltraFiestaMango = "ultra-fiesta-mango",
    UltraParadise = "ultra-paradise",
    UltraPeach = "ultra-peach",
    UltraRosa = "ultra-rosa",
    UltraStrawberryDreams = "ultra-strawberry-dreams",
    UltraVice = "ultra-vice",
    UltraViolet = "ultra-violet",
}

export interface AggregatedDrink {
    drink: Drink;
    price: number;
    volume: number; // in litres
}
