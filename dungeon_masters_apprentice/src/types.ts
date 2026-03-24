export type Item = {
    id: number,
    category: string;
    description: string;
    name: string;
    price: number;
    rarity: string;
    source: string;
    weight: number;
}

export type ItemEntry = {
    item: Item;
}

export type NPC = {
    id: number,
    age: number;
    characterClass: string;
    description: string;
    job: string;
    level: number;
    name: string;
    race: string;
}

export type NPCEntry = {
    npc : NPC;
}

export type NPCBelonging = {
    npcId: number,
    npcName: string,
    itemId: number,
    itemName: string,
    quantity: number;
    whereStored: string;
}

export type NPCBelongingEntry = {
    npcId: number,
    itemId: number,
    quantity: number;
    whereStored: string;
}

export type BelongingsKey = {
    itemId : number,
    npcId : number
}

export type ListState = 'npc'|"item"|"npcbelonging"