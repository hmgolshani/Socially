import { AlertCircle, WifiOff } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";

type GlobalLoaderProps = {
  isError: boolean;
  isPaused: boolean;
  onRetry: () => void;
};

const GlobalLoader = ({ isError, isPaused, onRetry }: GlobalLoaderProps) => {
  if (!isPaused && !isError) {
    return (
      <div className="initial-loader" role="status" aria-label="Loading">
        <div className="initial-spinner" />
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-background">
      {isPaused ? (
        <>
          <WifiOff className="size-8" />
          <p>You're offline.</p>
          <p className="text-sm text-muted-foreground">
            Waiting for internet connection...
          </p>
        </>
      ) : (
        <>
          <AlertCircle className="size-8" />
          <p>Something went wrong.</p>
          <Button onClick={onRetry}>Try again</Button>
        </>
      )}
    </div>
  );
};

export default GlobalLoader;
