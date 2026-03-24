import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {DataGrid,GridColDef,GridCellParams,GridToolbar,} from "@mui/x-data-grid";
import Snackbar from "@mui/material/Snackbar";

import {getItems, deleteItem} from "../API/Item.ts"
import AddItem from "./AddItem.tsx";
import EditItem from "./EditItem.tsx";

function ItemList(){
    const [open, setOpen] = useState(false);

    const [snackMessage, setSnackMessage] = useState<string>("");

    const queryClient = useQueryClient();

    const {data, isError, isLoading, isSuccess} = useQuery({
        queryKey: ["items"],
        queryFn: getItems,
    });

    const {mutate} = useMutation({
        mutationFn: deleteItem,
        onSuccess: () => {
            setSnackMessage("Item deleted!")
            setOpen(true);

            queryClient.invalidateQueries({queryKey:["items"]});
        },
        onError: (err: string) => {
            console.error(err);
        }
    });

    const columns: GridColDef[] = [
        {field: "name", headerName:"Name", width:100},
        {field: "description", headerName:"Description", width:200},
        {field: "source", headerName:"Source", width:100},
        {field: "category", headerName:"Category", width:100},
        {field: "rarity", headerName:"Rarity", width:100},
        {field: "price", headerName:"Price", width:100},
        {field: "weight", headerName:"Weight", width:100},
        {field: "edit", headerName: "", width:90, sortable:false, filterable:false, disableColumnMenu:true,
            renderCell: (params:GridCellParams) => (
                <div key={`edit-${params.row.id}`}>
                    <EditItem itemData={params.row}/>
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
        return <span>Error occured when fetching items...</span>
    } else if (isSuccess) {
        console.log("Item Rows",data);
        return (
            <>
                <AddItem />
                <DataGrid rows = {data} columns = {columns} disableRowSelectionOnClick={true} getRowId = {(row) => row.id} slots = {{toolbar:GridToolbar}} />
            
                <Snackbar open={open} autoHideDuration={2000} onClose={() => setOpen(false)} message={snackMessage}/>
            </>
        )
    }
}
export default ItemList;