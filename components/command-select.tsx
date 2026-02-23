"use client";

import { useState } from "react";
import { ChevronsUpDownIcon, CheckIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface CommandSelectOption {
    id: string;
    value: string;
    children: React.ReactNode;
}

interface CommandSelectProps {
    options: CommandSelectOption[];
    value: string;
    onValueChange: (value: string) => void;
    onSearchChange?: (search: string) => void;
    placeholder?: string;
    className?: string;
}

export const CommandSelect = ({
    options,
    value,
    onValueChange,
    onSearchChange,
    placeholder = "Select an option",
    className,
}: CommandSelectProps) => {
    const [open, setOpen] = useState(false);

    const selectedOption = options.find((option) => option.value === value);

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className={cn(
                        "justify-between font-normal",
                        !value && "text-muted-foreground",
                        className
                    )}
                    size="sm"
                >
                    {selectedOption ? selectedOption.children : placeholder}
                    <ChevronsUpDownIcon className="ml-2 size-4 shrink-0 opacity-50" />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[200px] p-0" align="start">
                <Command shouldFilter={!onSearchChange}>
                    <CommandInput placeholder="Search..." onValueChange={onSearchChange} />
                    <CommandList>
                        <CommandEmpty>No option found.</CommandEmpty>
                        <CommandGroup>
                            {options.map((option) => (
                                <CommandItem
                                    key={option.id}
                                    value={option.value}
                                    onSelect={(currentValue) => {
                                        onValueChange(currentValue === value ? "" : currentValue);
                                        setOpen(false);
                                    }}
                                >
                                    <CheckIcon
                                        className={cn(
                                            "mr-2 size-4",
                                            value === option.value ? "opacity-100" : "opacity-0"
                                        )}
                                    />
                                    {option.children}
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
};
