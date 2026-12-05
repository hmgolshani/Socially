import { ModeToggle } from "@/components/layouts/header/ModeToggle.tsx";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Menu } from "lucide-react";
import { NavLink, type NavLinkRenderProps } from "react-router";
import { navItems } from "@/components/layouts/header/navItems.ts";
import AuthButton from "@/components/layouts/header/AuthButton.tsx";
import NotificationBadge from "@/components/layouts/header/NotificationBadge.tsx";
import SearchUsers from "@/components/layouts/header/SearchUsers.tsx";

type MobileSidebarProps = {
  isAuthenticated: boolean;
  unreadCount: number;
  navLinkClass: (props: NavLinkRenderProps) => string;
  onLogout: () => void;
  loading: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const MobileSidebar = ({
  isAuthenticated,
  unreadCount,
  navLinkClass,
  onLogout,
  loading,
  open,
  onOpenChange,
}: MobileSidebarProps) => {
  return (
    <div className="flex items-center gap-4 lg:hidden">
      <ModeToggle />
      {isAuthenticated && <SearchUsers />}

      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetTrigger
          render={<Button size="icon" className="relative" />}
          aria-label="Open menu"
        >
          <Menu size={18} />
          {isAuthenticated && (
            <NotificationBadge
              count={unreadCount}
              dot
              className="absolute -top-1 -right-1"
            />
          )}
        </SheetTrigger>

        <SheetContent side="right" className="w-3/4">
          <SheetHeader>
            <SheetTitle>Menu</SheetTitle>
          </SheetHeader>
          <nav className="flex flex-col items-center gap-4 px-5 py-4">
            {navItems
              .filter((item) => !item.requiresAuth || isAuthenticated)
              .map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === "/"}
                  className={navLinkClass}
                  onClick={() => onOpenChange(false)}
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
              onClick={isAuthenticated ? onLogout : undefined}
              loading={loading}
            />
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default MobileSidebar;