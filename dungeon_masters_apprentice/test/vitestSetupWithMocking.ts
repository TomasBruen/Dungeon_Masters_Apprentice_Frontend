import {afterAll, afterEach, beforeAll} from "vitest";
import { setupServer } from "msw/node";
import { http, HttpResponse } from "msw";
import "@testing-library/jest-dom"

const npcPosts = [
    {
        id: 0,
        name:"testNPCName",
        description:"testNPCDescription",
        race:"testNPCRace",
        characterClass:"testNPCCharacterClass",
        job:"testNPCJob",
        age: 90,
        level: 18
    }
]

const itemPosts = [
    {
        id: 0,
        name:"testItemName",
        description:"testItemDescription",
        rarity:"testItemRarity",
        category:"testItemCategory",
        source:"testItemSource",
        price: 10,
        weight: 5
    }
]

const npcBelongingPosts = [
    {
        itemId: 0,
        npcId: 0,
        itemName: "testItemName",
        npcName: "testNPCName",
        quantity: 5,
        whereStored: "On their Person"
    }
]

export const restHandlers = [
    http.get('http://localhost:8080/api/items', ()=> {return HttpResponse.json(itemPosts)}),
    http.get('http://localhost:8080/api/npcs', ()=> {return HttpResponse.json(npcPosts)}),
    http.get('http://localhost:8080/api/npcbelongings', ()=> {return HttpResponse.json(npcBelongingPosts)})
]

const server = setupServer(...restHandlers)

beforeAll( () => server.listen({ onUnhandledRequest: "error"}))

afterAll( () => server.close() )

afterEach( () => server.restoreHandlers())