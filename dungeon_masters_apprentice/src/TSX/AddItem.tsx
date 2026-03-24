import {useState} from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

// Material UI components for pop‑up dialog windows
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogTitle from "@mui/material/DialogTitle";

import {saveItem} from "../API/Item.ts"
import ItemDialogContent from "./ItemDialogContent.tsx"
import type {Item} from "../types.ts"

function AddItem() {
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
        mutationFn: saveItem,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["items"]});
        },

        onError: (err: string) => {
            console.error(err);
        },
    });

    // opens the dialog
    const handleClickOpen = () => {
        setOpen(true);
    };

    // closes the dialog
    const handleClose = () => {
        setOpen(false);
    };

    // Updates the `car` object whenever an input field changes
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        // Spread the existing values, then overwrite the one that changed
        setItem({ ...item, [event.target.name]: event.target.value });
    };

    const handleSave = () => {
        mutate(item);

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
        handleClose();
    }

    return (
        <>
            <button className="optionButton" style={{width:"50vw"}} onClick={handleClickOpen}>Add new Item</button>

            <Dialog open={open} onClose = {handleClose}>
                <DialogTitle>New Item</DialogTitle>

                <ItemDialogContent item={item} handleChange={handleChange} />

                <DialogActions>
                    <button onClick={handleClose}>Cancel</button>
                    <button onClick={handleSave}>Save</button>
                </DialogActions>

            </Dialog>
        </>
    )
}
export default AddItem;