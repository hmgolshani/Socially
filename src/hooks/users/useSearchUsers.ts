import { useDebounce } from "use-debounce";
import { useQuery } from "@tanstack/react-query";
import { searchUsers } from "@/api/users.api.ts";

export const useSearchUsers = (query: string, enabled: boolean = true,) => {
  const normalizedQuery = query.replace(/[%_]/g, "").trim();
  const [debouncedQuery] = useDebounce(normalizedQuery, 300);

  return useQuery({
    queryKey: ["users", "search", debouncedQuery],
    queryFn: ({ signal }) => searchUsers(debouncedQuery, signal),
    enabled: enabled && debouncedQuery.length >= 2 && normalizedQuery === debouncedQuery,
    staleTime: 30_000,
  });
};