import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DropdownMenuDemo } from "./Dropdown"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { useState } from "react"

export function PopoverDemo({onSave}) {
    const [account, setAccount] = useState("");
    const [narration, setNarration] = useState("");
    const [amount, setAmount] = useState("");
    const [type, setType] = useState('debit');

    const handleSave = () => {
        console.log('handle save clicked');
        const newEntry = {
            account,
            narration, 
            amount: Number(amount)
        };

        onSave(newEntry, type);

        setAccount("");
        setNarration("");
        setAmount("");
    }

    const handleTypeChange = (selectedType) => {
        setType(selectedType);
    }

    return (
        <div className="px-3">
        <Popover className="w-full">
            <PopoverTrigger asChild>
                <Button variant="custom_variant">Add Entry</Button>
            </PopoverTrigger>
            <PopoverContent >
                <div className="grid gap-4">
                    <div className="grid gap-2">
                        <div className="grid grid-cols-3 items-center gap-4">
                            <Input
                                id="account"
                                className="col-span-2 h-8 w-full"
                                placeholder="Account"
                                value={account}
                                onChange={(e)=>setAccount(e.target.value)}
                            />
                        </div>
                        <div className="grid grid-cols-3 items-center gap-4">
                            <Input
                                id="narration"
                                className="col-span-2 h-8 w-full"
                                placeholder="Narration"
                                value={narration}
                                onChange={(e)=>setNarration(e.target.value)}
                            />
                        </div>
                        <div className="grid grid-cols-3 items-center gap-4">
                            <Input
                                id="amount"
                                type="number"
                                className="col-span-2 h-8 w-full"
                                placeholder="Amount"
                                value={amount}
                                onChange={(e)=>setAmount(e.target.value)}
                            />
                        </div>
                        <div className="flex justify-end"><p>Type: {type.charAt(0).toUpperCase() + type.slice(1)} <DropdownMenuDemo onSelect={handleTypeChange} /></p></div>
                        
                        
                            <Button onClick={handleSave}>Save</Button>
                    </div>
                </div>
            </PopoverContent>
        </Popover>
        </div>
    )
}
