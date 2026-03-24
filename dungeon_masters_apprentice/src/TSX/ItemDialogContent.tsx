import DialogContent from "@mui/material/DialogContent";
import "../CSS/App.css";

import { Item } from "../types";

type DialogFormProps = {
    item: Item;
    handleChange: (event:React.ChangeEvent<HTMLInputElement>) => void;
};

function ItemDialogContent({ item, handleChange} : DialogFormProps) {
    return(
        <>
            <DialogContent className = "content">
            
                <label className="label">Name</label>
                <input 
                    placeholder="Name" 
                    name = "name" 
                    value={item.name} 
                    onChange={handleChange}/>
                <br/>
                <label className="label">Description</label>
                <input 
                    placeholder="Description" 
                    name = "description" 
                    value={item.description} 
                    onChange={handleChange}/>
                <br/>
                <label className="label">Category</label>
                <input 
                    placeholder="Category" 
                    name = "category" 
                    value={item.category} 
                    onChange={handleChange}/>
                <br/>
                <label className="label">Rarity</label>
                <input 
                    placeholder="Rarity" 
                    name = "rarity" 
                    value={item.rarity} 
                    onChange={handleChange}/>
                <br/>
                <label className="label">Source</label>
                <input 
                    placeholder="Source" 
                    name = "source" 
                    value={item.source} 
                    onChange={handleChange}/>
                <br/>
                <label className="label">Price</label>
                <input 
                    placeholder="Price" 
                    name = "price" 
                    value={item.price} 
                    onChange={handleChange}/>
                <br/>
                <label className="label">Weight</label>
                <input 
                    placeholder="Weight" 
                    name = "weight" 
                    value={item.weight} 
                    onChange={handleChange}/>
                <br/>
            </DialogContent>
        </>
    )
} export default ItemDialogContent;