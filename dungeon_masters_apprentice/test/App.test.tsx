import {describe, test, expect} from "vitest";
import {userEvent} from "@testing-library/user-event";
import {render, screen, waitFor} from "@testing-library/react";
import App from "../src/TSX/App";
import "@testing-library/jest-dom/vitest";


describe("Testing Rending of App", () => {
    test("Entity data switching buttons render and functionality", async () =>{
        render(<App />);
        expect(screen.getByRole("button",{name: /NPCS/}));
        expect(screen.getByRole("button",{name: /Items/}));
        expect(screen.getByRole("button",{name: /NPCs Belongings/}));
        
        const user = userEvent.setup();
        // Change the displayed data list to Items and check if it renders correctly
        user.click(screen.getByRole("button",{name: /Items/}));
        
        // The "New Item" button is the first component rendered for the item listings
        await waitFor( () => expect(screen.getByRole("button",{name: /New Item/i})));
        // Next we will test if the mocked data entries are rendered correctly, note: the strings searched for correspond to the mocked return data
        expect(screen.getByText(/testItemName/i)).toBeInTheDocument();
        expect(screen.getByText(/testItemRarity/i)).toBeInTheDocument();
        expect(screen.getByText(/testItemCategory/i)).toBeInTheDocument();


        
        // Change the displayed data to npc belongings
        user.click(screen.getByRole("button",{name: /NPCs Belongings/}));
        // The "New NPC Belonging" button is the first component rendered for the npcBelonging listings
        await waitFor( () => expect(screen.getByRole("button",{name: /New NPC Belonging/i})));
        // Next we will test if the mocked data entries are rendered correctly, note: the strings searched for correspond to the mocked return data
        expect(screen.getByText(/testItemName/i)).toBeInTheDocument();
        expect(screen.getByText(/testNPCName/i)).toBeInTheDocument();
        expect(screen.getByText(/On their person/i)).toBeInTheDocument();

        // Change the displayed data to npcs
        await user.click(screen.getByRole("button",{name: /NPCS/}));
        // The "New NPC" button is the first component rendered for the npc listings
        await waitFor( () => expect(screen.getByRole("button",{name: /New NPC/i})));
        // Next we will test if the mocked data entries are rendered correctly, note: the strings searched for correspond to the mocked return data
        expect(screen.getByText(/testNPCName/i)).toBeInTheDocument();
        expect(screen.getByText(/testNPCRace/i)).toBeInTheDocument();
        expect(screen.getByText(/testNPCJob/i)).toBeInTheDocument();
        
    });
})