import * as React from "react";
import { Check, ChevronsUpDown, X } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { medicines } from "@/lib/medicines";

interface MedicineSearchProps {
  value: string;
  onChange: (name: string, pvmsNumber: string) => void;
}

export function MedicineSearch({ value, onChange }: MedicineSearchProps) {
  const [open, setOpen] = React.useState(false);

  const selected = medicines.find(m => m.name === value);

  function handleSelect(name: string) {
    const med = medicines.find(m => m.name === name);
    onChange(name, med?.pvmsNumber ?? "");
    setOpen(false);
  }

  function handleClear(e: React.MouseEvent) {
    e.stopPropagation();
    onChange("", "");
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between font-normal text-left h-auto min-h-9 py-2 px-3"
        >
          <span className={cn("truncate", !value && "text-muted-foreground")}>
            {selected ? selected.name : "Select medicine..."}
          </span>
          <div className="flex items-center gap-1 ml-2 shrink-0">
            {value && (
              <X
                className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground cursor-pointer"
                onClick={handleClear}
              />
            )}
            <ChevronsUpDown className="w-4 h-4 opacity-50" />
          </div>
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="p-0"
        style={{ width: "var(--radix-popover-trigger-width)" }}
        align="start"
      >
        <Command>
          <CommandInput placeholder="Search medicine..." />
          <CommandList className="max-h-60">
            <CommandEmpty>No medicine found.</CommandEmpty>
            <CommandGroup>
              {medicines.map(m => (
                <CommandItem
                  key={m.pvmsNumber}
                  value={m.name}
                  onSelect={handleSelect}
                  className="cursor-pointer"
                >
                  <Check
                    className={cn("mr-2 h-4 w-4 shrink-0", value === m.name ? "opacity-100" : "opacity-0")}
                  />
                  <span className="flex-1 truncate">{m.name}</span>
                  <span className="ml-2 text-xs text-muted-foreground shrink-0">{m.pvmsNumber}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
