import DialogContent from "@mui/material/DialogContent";
import "../CSS/App.css";

import { NPCBelongingEntry } from "../types";

type DialogFormProp = {
    npcBelonging : NPCBelongingEntry,
    handleChange : (event : React.ChangeEvent<HTMLInputElement>) => void;
}

function NPCBelongingEditDialogContent({ npcBelonging, handleChange} : DialogFormProp){
    return (
        <>
            <DialogContent className = "content">
                 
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
} export default NPCBelongingEditDialogContent;