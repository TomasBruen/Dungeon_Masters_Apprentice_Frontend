import {useState} from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

// Material UI components for pop‑up dialog windows
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogTitle from "@mui/material/DialogTitle";

import {saveNPC} from "../API/NPC.ts"
import NPCDialogContent from "./NPCDialogContent.tsx"
import type {NPC} from "../types.ts"

function AddNPC() {
    const queryClient = useQueryClient();

    const [open, setOpen] = useState(false);

    const [npc, setNPC] = useState<NPC>({
        id: 0,
        age: 0,
        characterClass: "",
        description: "",
        job: "",
        level: 0,
        name: "",
        race: "",
    });

    const { mutate } = useMutation({
        mutationFn: saveNPC,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["npcs"]});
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
        setNPC({ ...npc, [event.target.name]: event.target.value });
    };

    const handleSave = () => {
        mutate(npc);

        setNPC({
            id: 0,
            age: 0,
            characterClass: "",
            description: "",
            job: "",
            level: 0,
            name: "",
            race: "",
        });
        handleClose();
    }

    return (
        <>
            <button className="optionButton" style={{width:"50vw"}} onClick={handleClickOpen}>Add new NPC</button>

            <Dialog open={open} onClose = {handleClose}>
                <DialogTitle>New NPC</DialogTitle>

                <NPCDialogContent npc={npc} handleChange={handleChange} />

                <DialogActions>
                    <button onClick={handleClose}>Cancel</button>
                    <button onClick={handleSave}>Save</button>
                </DialogActions>

            </Dialog>
        </>
    )
}
export default AddNPC;