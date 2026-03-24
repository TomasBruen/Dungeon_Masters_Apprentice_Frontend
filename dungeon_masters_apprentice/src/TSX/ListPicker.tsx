
import NPCList from "./NPCList";
import ItemList from "./ItemList";
import NPCBelongingsList from "./NPCBelongingsList";
import type {ListState} from "../types"

type ListPickerProp ={
    listState : ListState;
};

function ListPicker({listState}: ListPickerProp){
    
    switch(listState){
        case "npc":{
            return <NPCList/>
            break;
        }
        case "item":{
            return <ItemList/>
            break;
        }
        case "npcbelonging":{
            return <NPCBelongingsList/>
            break;
        }
    }
       
} export default ListPicker;