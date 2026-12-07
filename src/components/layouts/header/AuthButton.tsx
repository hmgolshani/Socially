import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";

type AuthButtonProps = {
  isAuthenticated: boolean;
  onClick?: () => void;
  loading?: boolean;
};

export default function AuthButton({
  isAuthenticated,
  onClick,
  loading,
}: AuthButtonProps) {
  return isAuthenticated ? (
    <Button
      variant="ghost"
      aria-label="Logout"
      className="size-8 cursor-pointer p-0 text-foreground transition-colors hover:bg-transparent hover:text-destructive dark:hover:bg-transparent"
      onClick={onClick}
      loading={loading}
    >
      {!loading && <LogOut size={18} />}
    </Button>
  ) : (
    <Button
      nativeButton={false}
      render={<Link to="/login" />}
      onClick={onClick}
    >
      Sign in
    </Button>
  );
}
