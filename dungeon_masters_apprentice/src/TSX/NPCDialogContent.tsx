import DialogContent from "@mui/material/DialogContent";
import "../CSS/App.css";

import type {NPC} from "../types.ts";

type DialogFormProps = {
    npc: NPC;
    handleChange: (event:React.ChangeEvent<HTMLInputElement>) => void;
};

function NPCDialogContent({ npc, handleChange} : DialogFormProps){
    return (
        <>
            <DialogContent className = "content">

                <label className="label">Name</label>
                <input 
                    placeholder="Name" 
                    name = "name" 
                    value={npc.name} 
                    onChange={handleChange}/>
                <br/>
                <label className="label">Description</label>
                <input 
                    placeholder="Description" 
                    name = "description" 
                    value={npc.description} 
                    onChange={handleChange}/>
                <br/>
                <label className="label">Job</label>
                <input 
                    placeholder="Job" 
                    name = "job" 
                    value={npc.job} 
                    onChange={handleChange}/>
                <br/>
                <label className="label">Race</label>
                <input 
                    placeholder="Race" 
                    name = "race" 
                    value={npc.race} 
                    onChange={handleChange}/>
                <br/>
                <label className="label">CharacterClass</label>
                <input 
                    placeholder="CharacterClass" 
                    name = "characterClass" 
                    value={npc.characterClass} 
                    onChange={handleChange}/>
                <br/>
                <label className="label">Age</label>
                <input 
                    placeholder="Age" 
                    name = "age" 
                    value={npc.age} 
                    onChange={handleChange}/>
                <br/>
                <label className="label">Level</label>
                <input 
                    placeholder="Level" 
                    name = "level" 
                    value={npc.level} 
                    onChange={handleChange}/>
                <br/>
            </DialogContent>
        </>
    );
}
export default NPCDialogContent;