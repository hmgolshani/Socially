import { ModeToggle } from "@/components/ModeToggle.tsx";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Menu} from "lucide-react";
import { NavLink, type NavLinkRenderProps } from "react-router";
import { navItems } from "@/components/layouts/navItems.ts";
import AuthButton from "@/components/layouts/AuthButton.tsx";
import SearchUsers from "@/components/SearchUsers.tsx";

type MobileSidebarProps = {
  isAuthenticated: boolean;
  navLinkClass:(props:NavLinkRenderProps) => string ;
  onLogout: () => void;
  loading: boolean;
  open:boolean;
  onOpenChange:(open:boolean) => void;
}
const MobileSidebar = ({isAuthenticated,navLinkClass,onLogout,loading ,open,onOpenChange}:MobileSidebarProps) => {
  return (
    <div className="flex items-center gap-4 lg:hidden">
      <ModeToggle />
      {isAuthenticated && <SearchUsers />}

      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetTrigger render={<Button size="icon" />} aria-label="Open menu">
          <Menu size={18} />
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
                  <Icon size={18} />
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