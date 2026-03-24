import { useState } from "react";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogTitle from "@mui/material/DialogTitle";
import {useMutation, useQueryClient} from "@tanstack/react-query"

import NPCBeloningEditDialogContent from "./NPCBelongingEditDialogContent";
import { NPCBelongingEntry } from "../types";
import { updateBelonging } from "../API/NPCBelonging";

type FormProps = {
    belongingData : NPCBelongingEntry
}

function EditNPCBelonging({belongingData}:FormProps){
    
    const queryClient = useQueryClient();
    
    const [open, setOpen] = useState(false);

    const [npcBelonging, setNPCBelonging] = useState<NPCBelongingEntry>({
        npcId: 0,
        itemId: 0,
        whereStored: "",
        quantity: 0,
    });

    const { mutate } = useMutation({
        mutationFn: updateBelonging,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["npcBelonging"]});
        },
        onError: (err: string) => {
            console.error(err);
        },
    });

    const handleClickOpen = () => {
        setOpen(true);

        setNPCBelonging({
            npcId: belongingData.npcId,
            itemId: belongingData.itemId,
            whereStored: belongingData.whereStored,
            quantity: belongingData.quantity,
        });
    };

    const handleClose = () => {
        setOpen(false);
    }

    const handleSave = () => {
        // The API expects a wrapper CarEntry object: { car: { ...fields } }
        const npcBelongingEntry: NPCBelongingEntry = { 
            npcId : npcBelonging.npcId,
            itemId: npcBelonging.itemId,
            quantity: npcBelonging.quantity,
            whereStored: npcBelonging.whereStored, 
        };

        // Trigger the React Query mutation to update the backend
        mutate(npcBelongingEntry);

        // Reset form fields for next time
        setNPCBelonging({
            npcId: 0,
            itemId: 0,
            whereStored: "",
            quantity: 0,
        });

        // Close the dialog
        setOpen(false);
    };

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setNPCBelonging({ ...npcBelonging, [event.target.name] : event.target.value})
    };

    return (
        <>
            <button className="optionButton" style={{color:"blue" , border:"2px solid blue"}} onClick={handleClickOpen}>Edit</button>

            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>Edit NPC Belonging</DialogTitle>

                <NPCBeloningEditDialogContent npcBelonging={npcBelonging} handleChange={handleChange} />
                <DialogActions>
                <button onClick={handleClose}>Cancel</button>
                <button onClick={handleSave}>Save</button>
                </DialogActions>
            </Dialog>
        </>
    )
} export default EditNPCBelonging;