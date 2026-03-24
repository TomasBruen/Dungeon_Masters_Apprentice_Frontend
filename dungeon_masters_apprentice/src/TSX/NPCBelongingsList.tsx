import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {DataGrid,GridColDef,GridCellParams,GridToolbar,} from "@mui/x-data-grid";
import Snackbar from "@mui/material/Snackbar";

import {getBelongings, deleteBelonging} from "../API/NPCBelonging.ts"
import AddNPCBelonging from "./AddNPCBelonging.tsx";
import EditNPCBelonging from "./EditNPCBelonging.tsx";
import { BelongingsKey } from "../types.ts";

function NPCBelongingsList(){
    const [open, setOpen] = useState(false);

    const [snackMessage, setSnackMessage] = useState<string>("");

    const queryClient = useQueryClient();

    const {data, isError, isLoading, isSuccess} = useQuery({
        queryKey: ["npcbelongings"],
        queryFn: getBelongings,
    });

    const {mutate} = useMutation({
        mutationFn: deleteBelonging,
        onSuccess: () => {
            setSnackMessage("NPCs Belonging deleted!")
            setOpen(true);

            queryClient.invalidateQueries({queryKey:["npcbelongings"]});
        },
        onError: (err: string) => {
            console.error(err);
        }
    });


    const columns: GridColDef[] = [
        {field: "itemId", headerName:"Item ID", width:75},
        {field: "itemName", headerName:"Item Name", width:150},
        {field: "npcId", headerName:"NPC ID", width:75},
        {field: "npcName", headerName:"NPC Name", width:150},
        {field: "quantity", headerName:"Quantity", width:75},
        {field: "whereStored", headerName:"WhereStored", width:200},
        {field: "edit", headerName: "", width:90, sortable:false, filterable:false, disableColumnMenu:true,
            renderCell: (params:GridCellParams) => (
                <div key={`edit-${params.row.id}`}>
                    <EditNPCBelonging belongingData={params.row}/>
                </div>
            ),
        },
        {field: "delete", headerName: "", width: 110, sortable: false, filterable: false, disableColumnMenu: true,
            renderCell: (params: GridCellParams) => (
                <div key={`delete-${params.row.id}`}>
                    <button className="optionButton" style={{color:"red" , border:"2px solid red"}} onClick={() => {
                        if (
                            window.confirm(
                            `Are you sure you want to delete ${params.row.name}?`,
                            )
                        ) {
                            // Call the mutation with the row's id
                            const mutateKey : BelongingsKey = {itemId : params.row.itemId , npcId : params.row.npcId};
                            mutate(mutateKey);
                             
                        }
                        }}>
                    Delete
                    </button>
                </div>
            ),
        },
    ];

    if(isLoading){
        return <span>Loading...</span>
    } else if (isError) {
        return <span>Error occured when fetching npc belongings...</span>
    } else if (isSuccess) {
        console.log("NPC Belonging Rows",data);
        return (
            <>
                <AddNPCBelonging />
                <DataGrid rows = {data} columns = {columns} disableRowSelectionOnClick={true} getRowId = {(row) => `${row.itemId}-${row.npcId}`} slots = {{toolbar:GridToolbar}} />
            
                <Snackbar open={open} autoHideDuration={2000} onClose={() => setOpen(false)} message={snackMessage}/>
            </>
        )
    }
}
export default NPCBelongingsList;