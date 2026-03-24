import { useState } from 'react'

import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import CssBaseline from "@mui/material/CssBaseline";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import '../CSS/App.css'
import ListPicker from "./ListPicker"
import { ListState } from '../types';

const queryClient = new QueryClient();

function App() {
  const [contentDisplayed, setContentDisplayed] = useState<ListState>("npc")
  
  return (
    <>
    <Container maxWidth="xl">
      <CssBaseline/>
      <AppBar position = "static">
        <Toolbar>
          <Typography variant="h6"> Dungeon Masters Apprentice</Typography>
        </Toolbar>
      </AppBar>
      <table>
        <tbody>
          <tr>
            <td>
              <button className="entityButton" onClick={()=>{
                setContentDisplayed("npc")
              }}>
                NPCS
              </button>
            </td>
            <td>
              <button className="entityButton" onClick={()=>{
                setContentDisplayed("item")
              }}>
                Items
              </button>
            </td>
            <td>
              <button className="entityButton" onClick={()=>{
                setContentDisplayed("npcbelonging")
              }}>
                NPCs Belongings
              </button>
            </td>
          </tr>
        </tbody>
      </table>
      <QueryClientProvider client={queryClient}>

        <h2>Currently displaying {contentDisplayed}s</h2>
        <ListPicker listState={contentDisplayed}/>
        
      </QueryClientProvider>

    </Container>
    </>
  )
}

export default App
