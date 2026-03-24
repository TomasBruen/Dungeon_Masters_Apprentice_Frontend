import type {Item, ItemEntry} from '../types.ts';
import axios from 'axios';

export const getItems = async() : Promise<Item[]> => {
    const response = await axios.get(`${import.meta.env.VITE_API_URL}/items`);
    return response.data;
}

export const deleteItem = async(itemId: number) : Promise<Item> => {
    const response = await axios.delete(`${import.meta.env.VITE_API_URL}/items/${itemId}`);
    return response.data;
}

export const saveItem = async(item: Item) : Promise<Item> => {
    const response = await axios.post(`${import.meta.env.VITE_API_URL}/items`,item,{
        headers : {'Content-Type' : 'application/json'}
    });
    return response.data;
}

export const updateItem = async(itemEntry: ItemEntry) : Promise<Item> => {
    const response = await axios.put(`${import.meta.env.VITE_API_URL}/items/${itemEntry.item.id}`,itemEntry.item,{
        headers : {'Content-Type' : 'application/json'}
    });
    return response.data;
}