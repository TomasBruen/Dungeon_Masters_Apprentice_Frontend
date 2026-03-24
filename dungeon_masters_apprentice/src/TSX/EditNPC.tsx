import { useState } from "react";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogTitle from "@mui/material/DialogTitle";
import {useMutation, useQueryClient} from "@tanstack/react-query"

import NPCDialogContent from "./NPCDialogContent.tsx";
import {NPC, NPCEntry} from "../types.ts"
import { updateNPC } from "../API/NPC.ts";

type FormProps = {
    npcData:NPC;
}
function EditNPC( {npcData}: FormProps ){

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
        mutationFn: updateNPC,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["npcs"]});
        },
        onError: (err: string) => {
            console.error(err);
        },
    });

    const handleClickOpen = () => {
        setOpen(true);

        setNPC({
            id: npcData.id,
            age: npcData.age,
            characterClass: npcData.characterClass,
            description: npcData.description,
            job: npcData.job,
            level: npcData.level,
            name: npcData.name,
            race: npcData.race,
        });
    };

    const handleClose = () => {
        setOpen(false);
    }

    const handleSave = () => {
        // The API expects a wrapper CarEntry object: { car: { ...fields } }
        const npcEntry: NPCEntry = { npc };

        // Trigger the React Query mutation to update the backend
        mutate(npcEntry);

        // Reset form fields for next time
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

        // Close the dialog
        setOpen(false);
    };

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setNPC({ ...npc, [event.target.name] : event.target.value})
    };

    return(
        <>
            <button className="optionButton" style={{color:"blue" , border:"2px solid blue"}} onClick={handleClickOpen}>Edit</button>

            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>Edit NPC</DialogTitle>

                <NPCDialogContent npc={npc} handleChange={handleChange} />
                <DialogActions>
                <button onClick={handleClose}>Cancel</button>
                <button onClick={handleSave}>Save</button>
                </DialogActions>
            </Dialog>
        </>
    )
}export default EditNPC;