import { Button } from "@/components/ui/button.tsx";
import { Search } from "lucide-react";
import { useState } from "react";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command.tsx";

const SearchUsers = () => {
  const users = [
    { id: 1, name: "Ali Mohammadi" },
    { id: 2, name: "Sara Ahmadi" },
    { id: 3, name: "Sepehr" },
    { id: 4, name: "Kasra" },
    { id: 5, name: "Sina" },
  ];
  const[open, setOpen] = useState(false);
  return (
    <>
      <Button variant="outline" size="icon" onClick={() => setOpen(true)}>
        <Search className="size-4" />
      </Button>

      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title="Search users"
        description="Find users on Socially"
        showCloseButton={true}
      >
        <Command>
          <CommandInput placeholder="Search users..." />

          <CommandList>
            <CommandEmpty>No users found.</CommandEmpty>

            <CommandGroup heading="Users">
              {users.map((user) => (
                <CommandItem
                  key={user.id}
                  value={user.name}
                  onSelect={() => setOpen(false)}
                  className="cursor-pointer"
                >
                  {user.name}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
};

export default SearchUsers;