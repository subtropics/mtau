export interface Drink {
    drink: DrinkType;
    price: number;
}

export type DrinkType = "classic" | "ultrazero";