import { useState } from "react";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogTitle from "@mui/material/DialogTitle";
import {useMutation, useQueryClient} from "@tanstack/react-query"

import ItemDialogContent from "./ItemDialogContent";
import { Item, ItemEntry } from "../types"
import { updateItem } from "../API/Item";


type FormProps = {
    itemData: Item
}

function EditItem( {itemData} : FormProps ){

    const queryClient = useQueryClient();
    
    const [open, setOpen] = useState(false);

    const [item, setItem] = useState<Item>({
        id: 0,
        name: "",
        category: "",
        description: "",
        rarity: "",
        price: 0,
        source: "",
        weight: 0,
    });

    const { mutate } = useMutation({
        mutationFn: updateItem,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["items"]});
        },
        onError: (err: string) => {
            console.error(err);
        },
    });

    const handleClickOpen = () => {
        setOpen(true);

        setItem({
            id: itemData.id,
            name: itemData.name,
            category: itemData.category,
            description: itemData.description,
            rarity: itemData.rarity,
            price: itemData.price,
            source: itemData.source,
            weight: itemData.weight,
        });
    };

    const handleClose = () => {
        setOpen(false);
    }

    const handleSave = () => {
        // The API expects a wrapper CarEntry object: { car: { ...fields } }
        const itemEntry: ItemEntry = { item };

        // Trigger the React Query mutation to update the backend
        mutate(itemEntry);

        // Reset form fields for next time
        setItem({
            id: 0,
            name: "",
            category: "",
            description: "",
            rarity: "",
            price: 0,
            source: "",
            weight: 0,
        });

        // Close the dialog
        setOpen(false);
    };

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setItem({ ...item, [event.target.name] : event.target.value})
    };

    return (
        <>
            <button className="optionButton" style={{color:"blue" , border:"2px solid blue"}} onClick={handleClickOpen}>Edit</button>

            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>Edit Item</DialogTitle>

                <ItemDialogContent item={item} handleChange={handleChange} />
                <DialogActions>
                <button onClick={handleClose}>Cancel</button>
                <button onClick={handleSave}>Save</button>
                </DialogActions>
            </Dialog>
        </>
    )
} export default EditItem