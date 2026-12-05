import {
  Link,
  NavLink,
  type NavLinkRenderProps,
  useNavigate,
} from "react-router";
import { cn } from "@/lib/utils.ts";
import { ModeToggle } from "@/components/layouts/header/ModeToggle.tsx";
import MobileSidebar from "@/components/layouts/header/MobileSidebar.tsx";
import { navItems } from "@/components/layouts/header/navItems.ts";
import AuthButton from "@/components/layouts/header/AuthButton.tsx";
import NotificationBadge from "@/components/layouts/header/NotificationBadge.tsx";
import { useSession } from "@/hooks/auth/useSession.ts";
import { useLogout } from "@/hooks/auth/useLogout.ts";
import { useUnreadNotificationsCount } from "@/hooks/notifications/useUnreadNotificationsCount.ts";
import toast from "react-hot-toast";
import { useState } from "react";
import SearchUsers from "@/components/layouts/header/SearchUsers.tsx";

const Header = () => {
  const { data: session } = useSession();
  const isAuthenticated = !!session?.data?.user;
  const unreadCount = useUnreadNotificationsCount(isAuthenticated);

  const navigate = useNavigate();

  const { mutate: logout, isPending } = useLogout();

  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout(undefined, {
      onSuccess: () => {
        toast.success("Logged out successfully");
        setMobileOpen(false);
        navigate("/", { replace: true });
      },
      onError: () => {
        toast.error("Logout failed. Please try again.");
      },
    });
  };

  const navLinkClass = ({ isActive }: NavLinkRenderProps) =>
    cn(
      "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
      isActive
        ? "bg-accent text-accent-foreground"
        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
    );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-layout-header backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-314 items-center justify-between px-4">
        <Link to="/" className="font-mono text-xl font-bold">
          Socially
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          <ModeToggle />
          {isAuthenticated && <SearchUsers />}
          {navItems
            .filter((item) => !item.requiresAuth || isAuthenticated)
            .map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={navLinkClass}
              >
                <span className="relative inline-flex shrink-0">
                  <Icon size={18} />
                  {to === "/notifications" && (
                    <NotificationBadge
                      count={unreadCount}
                      className="absolute -top-1.5 -right-1.5"
                    />
                  )}
                </span>
                {label}
              </NavLink>
            ))}
          <AuthButton
            isAuthenticated={isAuthenticated}
            onClick={isAuthenticated ? handleLogout : undefined}
            loading={isPending}
          />
        </nav>
        <MobileSidebar
          isAuthenticated={isAuthenticated}
          unreadCount={unreadCount}
          navLinkClass={navLinkClass}
          onLogout={handleLogout}
          loading={isPending}
          open={mobileOpen}
          onOpenChange={setMobileOpen}
        />
      </div>
    </header>
  );
};

export default Header;