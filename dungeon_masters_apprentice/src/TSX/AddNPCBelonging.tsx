import {useState} from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

// Material UI components for pop‑up dialog windows
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogTitle from "@mui/material/DialogTitle";

import {saveBelonging} from "../API/NPCBelonging.ts"
import NPCBelongingDialogContent from "./NPCBelongingDialogContent.tsx";
import type {NPCBelongingEntry} from "../types.ts"

function AddNPCBelonging() {
    const queryClient = useQueryClient();

    const [open, setOpen] = useState(false);

    const [npcBelonging, setNPCBelonging] = useState<NPCBelongingEntry>({
        npcId: 0,
        itemId: 0,
        whereStored: "",
        quantity: 0,
    });

    const { mutate } = useMutation({
        mutationFn: saveBelonging,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["npcBelonging"]});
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
        setNPCBelonging({ ...npcBelonging, [event.target.name]: event.target.value });
    };

    const handleSave = () => {
        mutate(npcBelonging);

        setNPCBelonging({
            npcId: 0,
            itemId: 0,
            whereStored: "",
            quantity: 0,
        });
        handleClose();
    }

    return (
        <>
            <button className="optionButton" style={{width:"50vw"}} onClick={handleClickOpen}>Add new NPC Belonging</button>

            <Dialog open={open} onClose = {handleClose}>
                <DialogTitle>New NPC Belonging</DialogTitle>

                <NPCBelongingDialogContent npcBelonging={npcBelonging} handleChange={handleChange} />

                <DialogActions>
                    <button onClick={handleClose}>Cancel</button>
                    <button onClick={handleSave}>Save</button>
                </DialogActions>

            </Dialog>
        </>
    )
}
export default AddNPCBelonging;