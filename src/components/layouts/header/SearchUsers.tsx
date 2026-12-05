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
import { useSearchUsers } from "@/hooks/users/useSearchUsers.ts";
import { useNavigate } from "react-router";
import { getUsername } from "@/lib/user.ts";
import UserAvatar from "@/components/shared/UserAvatar.tsx";

const SearchUsers = () => {
  const navigate = useNavigate();
  const handleOpenChange = (value: boolean) => {
    setOpen(value);

    if (!value) {
      setQuery("");
    }
  };

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const { data, isFetching, isError, isSuccess } = useSearchUsers(query, open);

  const users = data?.data ?? [];

  const hasValidQuery = query.replace(/[%_]/g, "").trim().length >= 2;
  return (
    <>
      <Button variant="outline" size="icon" onClick={() => setOpen(true)}>
        <Search className="size-4" />
      </Button>

      <CommandDialog
        open={open}
        onOpenChange={handleOpenChange}
        title="Search users"
        description="Find users on Socially"
        showCloseButton={true}
      >
        <Command shouldFilter={false}>
          <CommandInput
            placeholder="Search users..."
            value={query}
            onValueChange={setQuery}
          />

          <CommandList>
            <CommandList>
              {!hasValidQuery ? (
                <div className="py-6 text-center text-sm text-muted-foreground">
                  Start typing to find users.
                </div>
              ) : isFetching ? (
                <div className="py-6 text-center text-sm text-muted-foreground">
                  Searching...
                </div>
              ) : isError ? (
                <div className="py-6 text-center text-sm text-destructive">
                  Failed to search users.
                </div>
              ) : isSuccess && users.length === 0 ? (
                <CommandEmpty>No users found.</CommandEmpty>
              ) : (
                <CommandGroup heading="Users">
                  {users.map((user) => (
                    <CommandItem
                      key={user.id}
                      value={user.id}
                      onSelect={() => {
                        handleOpenChange(false);
                        navigate(`/profile/${getUsername(user.email)}`);
                      }}
                      className="cursor-pointer gap-3"
                    >
                      <UserAvatar
                        name={user.name}
                        username={getUsername(user.email)}
                        src={user.image}
                        size="sm"
                      />

                      <div className="flex flex-col">
                        <span className="font-medium">{user.name}</span>

                        <span className="text-xs text-muted-foreground">
                          @{getUsername(user.email)}
                        </span>
                      </div>
                    </CommandItem>
                  ))}
                </CommandGroup>
              )}
            </CommandList>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
};

export default SearchUsers;
