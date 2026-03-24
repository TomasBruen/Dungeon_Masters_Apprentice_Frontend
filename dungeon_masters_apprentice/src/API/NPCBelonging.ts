import type {BelongingsKey, NPCBelonging, NPCBelongingEntry } from "../types.ts";
import axios from 'axios';


export const getBelongings = async(): Promise<NPCBelonging[]> => {
    const response = await axios.get(`${import.meta.env.VITE_API_URL}/npcbelongings`);
    return response.data;
}

export const deleteBelonging = async(belongingId: BelongingsKey): Promise<NPCBelonging> =>{
    const response = await axios.delete(`${import.meta.env.VITE_API_URL}/npcbelongings/npc/${belongingId.npcId}/item/${belongingId.itemId}`);
    return response.data;
}

export const saveBelonging = async(npcBelonging: NPCBelongingEntry): Promise<NPCBelonging> =>{
    const response = await axios.post(`${import.meta.env.VITE_API_URL}/npcbelongings/save`, npcBelonging, {
        headers: {'Content-Type': 'application/json'}
    });
    return response.data;
}

export const updateBelonging = async(npcBelongingEntry: NPCBelongingEntry): Promise<NPCBelonging> =>{
    const response = await axios.put(`${import.meta.env.VITE_API_URL}/npcbelongings/update`, npcBelongingEntry, {
        headers: {'Content-Type': 'application/json'}
    });
    return response.data;
}