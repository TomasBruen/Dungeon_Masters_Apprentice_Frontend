import DialogContent from "@mui/material/DialogContent";
import "../CSS/App.css";

import { NPCBelongingEntry } from "../types";

type DialogFormProp = {
    npcBelonging : NPCBelongingEntry,
    handleChange : (event : React.ChangeEvent<HTMLInputElement>) => void;
}

function NPCBelongingDialogContent({ npcBelonging, handleChange} : DialogFormProp){
    return (
        <>
            <DialogContent className = "content">
                        
                <label className="label">NPC ID</label>
                <input 
                    placeholder="NPC ID" 
                    name = "npcId" 
                    value={npcBelonging.npcId} 
                    onChange={handleChange}/>
                <br/>
                <label className="label">Item ID</label>
                <input 
                    placeholder="Item ID" 
                    name = "itemId" 
                    value={npcBelonging.itemId} 
                    onChange={handleChange}/>
                <br/>
                <label className="label">Quantity</label>
                <input 
                    placeholder="Quantity" 
                    name = "quantity" 
                    value={npcBelonging.quantity} 
                    onChange={handleChange}/>
                <br/>
                <label className="label">Where Stored</label>
                <input 
                    placeholder="Where Stored" 
                    name = "whereStored" 
                    value={npcBelonging.whereStored} 
                    onChange={handleChange}/>
                <br/>
            </DialogContent>
        </>
    )
} export default NPCBelongingDialogContent;