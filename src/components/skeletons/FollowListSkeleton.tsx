import { Skeleton } from "@/components/ui/skeleton";

const FollowListSkeleton = () => {
  return (
    <div
      className="flex flex-col gap-2"
      role="status"
      aria-label="Loading users"
      aria-busy="true"
    >
      {Array.from({ length: 3 }, (_, index) => (
        <div key={index} className="flex items-center gap-3 p-2">
          <Skeleton className="size-10 shrink-0 rounded-full" />
          <Skeleton className="h-4 w-28" />
        </div>
      ))}
    </div>
  );
};

export default FollowListSkeleton;