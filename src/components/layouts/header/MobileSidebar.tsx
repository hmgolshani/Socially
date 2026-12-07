import { ModeToggle } from "@/components/layouts/header/ModeToggle.tsx";

import { NavLink} from "react-router";
import { navItems } from "@/components/layouts/header/navItems.ts";
import AuthButton from "@/components/layouts/header/AuthButton.tsx";
import NotificationBadge from "@/components/layouts/header/NotificationBadge.tsx";
import SearchUsers from "@/components/layouts/header/SearchUsers.tsx";
import { cn } from "@/lib/utils.ts";
import { createPortal } from "react-dom";

type MobileSidebarProps = {
  isAuthenticated: boolean;
  unreadCount: number;
  onLogout: () => void;
  loading: boolean;
};

const MobileSidebar = ({
  isAuthenticated,
  unreadCount,
  onLogout,
  loading,
}: MobileSidebarProps) => {
  return (
    <>
      <div className="flex items-center gap-4 lg:hidden">
        <ModeToggle />
        {isAuthenticated && <SearchUsers />}
        <AuthButton
          isAuthenticated={isAuthenticated}
          onClick={isAuthenticated ? onLogout : undefined}
          loading={loading}
        />
      </div>

      {isAuthenticated &&
        createPortal(
          <nav className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-around border-t bg-layout-header pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                aria-label={label}
                className={({ isActive }) =>
                  cn(
                    "flex flex-col items-center gap-1 px-4 py-1 text-xs",
                    isActive ? "text-foreground" : "text-muted-foreground",
                  )
                }
              >
                <span className="relative inline-flex">
                  <Icon size={22} />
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
          </nav>,
          document.body,
        )}
    </>
  );
};

export default MobileSidebar;