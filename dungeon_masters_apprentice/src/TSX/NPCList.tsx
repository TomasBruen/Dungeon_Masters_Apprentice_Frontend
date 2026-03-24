import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {DataGrid,GridColDef,GridCellParams,GridToolbar,} from "@mui/x-data-grid";
import Snackbar from "@mui/material/Snackbar";

import {getNPCs, deleteNPC} from "../API/NPC.ts"
import AddNPC from "./AddNPC.tsx";
import EditNPC from "./EditNPC.tsx";

function NPCList(){
    const [open, setOpen] = useState(false);

    const [snackMessage, setSnackMessage] = useState<string>("");

    const queryClient = useQueryClient();

    const {data, isError, isLoading, isSuccess} = useQuery({
        queryKey: ["npcs"],
        queryFn: getNPCs,
    });

    const {mutate} = useMutation({
        mutationFn: deleteNPC,
        onSuccess: () => {
            setSnackMessage("NPC deleted!")
            setOpen(true);

            queryClient.invalidateQueries({queryKey:["npcs"]});
        },
        onError: (err: string) => {
            console.error(err);
        }
    });

    const columns: GridColDef[] = [
        {field: "name", headerName:"Name", width:100},
        {field: "description", headerName:"Description", width:200},
        {field: "job", headerName:"Job", width:100},
        {field: "race", headerName:"Race", width:100},
        {field: "characterClass", headerName:"Character Class", width:100},
        {field: "age", headerName:"Age", width:100},
        {field: "level", headerName:"Level", width:100},
        {field: "edit", headerName: "", width:90, sortable:false, filterable:false, disableColumnMenu:true,
            renderCell: (params:GridCellParams) => (
                <div key={`edit-${params.row.id}`}>
                    <EditNPC npcData={params.row}/>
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
                            mutate(params.row.id);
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
        return <span>Error occured when fetching npcs...</span>
    } else if (isSuccess) {
        console.log("NPC Rows",data);
        return (
            <>
                <AddNPC />
                <DataGrid rows = {data} columns = {columns} disableRowSelectionOnClick={true} getRowId = {(row) => row.id} slots = {{toolbar:GridToolbar}} />
            
                <Snackbar open={open} autoHideDuration={2000} onClose={() => setOpen(false)} message={snackMessage}/>
            </>
        )
    }
}
export default NPCList;