import type {NPC, NPCEntry} from '../types.ts';
import axios from 'axios';

export const getNPCs = async() : Promise<NPC[]> => {
    const response = await axios.get(`${import.meta.env.VITE_API_URL}/npcs`);
    return response.data;
}

export const deleteNPC = async(npcId: number) : Promise<NPC> => {
    const response = await axios.delete(`${import.meta.env.VITE_API_URL}/npcs/${npcId}`);
    return response.data;
}

export const saveNPC = async (npc: NPC) : Promise<NPC> => {
    const response = await axios.post(`${import.meta.env.VITE_API_URL}/npcs`,npc,{
        headers : {"Content-Type" : "application/json"}
    });
    return response.data;
}

export const updateNPC = async(npcEntry: NPCEntry) : Promise<NPC> => {
    const response = await axios.put(`${import.meta.env.VITE_API_URL}/npcs/${npcEntry.npc.id}`, npcEntry.npc,{
        headers : {"Content-Type" : "application/json"}
    });
    return response.data;
}