import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";

const SideProfileCardSkeleton = () => {
  return (
    <div
      className="rounded-xl border border-layout-border bg-layout-card p-6"
      role="status"
      aria-busy="true"
      aria-label="Loading profile"
    >
      <Skeleton className="mx-auto size-16 rounded-full" />

      <div className="mt-3 flex flex-col items-center gap-1">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-4 w-24" />
      </div>

      <Separator className="my-4 bg-layout-border" />

      <div className="flex justify-between">
        <div className="flex flex-col items-center gap-1">
          <Skeleton className="h-5 w-6" />
          <Skeleton className="h-4 w-14" />
        </div>

        <div className="flex flex-col items-center gap-1">
          <Skeleton className="h-5 w-6" />
          <Skeleton className="h-4 w-14" />
        </div>
      </div>

      <Separator className="my-4 bg-layout-border" />

      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <Skeleton className="size-4 shrink-0" />
          <Skeleton className="h-5 w-24" />
        </div>

        <div className="flex items-center gap-2">
          <Skeleton className="size-4 shrink-0" />
          <Skeleton className="h-5 w-28" />
        </div>
      </div>
    </div>
  );
};

export default SideProfileCardSkeleton;