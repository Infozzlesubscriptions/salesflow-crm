import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  BarChart3,
  Phone,
  Settings,
  Menu,
  X,
  TrendingUp,
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";

function Logo() {
  const { user } = useAuth();
  const subtitle =
    user?.role === "rep"
      ? "Sales Rep CRM"
      : user?.role === "admin"
      ? "Admin CRM"
      : "Manager CRM";

  return (
    <div className="flex items-center gap-2.5">
      <div className="h-9 w-9 rounded-xl bg-[#1e3a5f] flex items-center justify-center shadow-sm">
        <TrendingUp className="h-5 w-5 text-white" strokeWidth={2.5} />
      </div>
      <div className="flex flex-col">
        <span className="text-sm font-bold leading-tight text-[#1e3a5f]">
          SalesFlow
        </span>
        <span className="text-[10px] font-medium uppercase tracking-wider text-slate-500">
          {subtitle}
        </span>
      </div>
    </div>
  );
}

const navItems = [
  { path: "/", label: "Dashboard", icon: BarChart3 },
  { path: "/calls", label: "Calls", icon: Phone },
  { path: "/settings", label: "Settings", icon: Settings },
];

function UserProfile() {
  const { user, logout } = useAuth();

  return (
    <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-3">
      <div className="h-9 w-9 rounded-full bg-[#1e3a5f] flex items-center justify-center text-white text-xs font-bold">
        {user?.name
          .split(" ")
          .map((n) => n[0])
          .join("")}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold text-slate-900 truncate">
          {user?.name}
        </p>
        <p className="text-[10px] text-slate-500 truncate">{user?.email}</p>
      </div>
      <Button
        variant="ghost"
        size="icon"
        onClick={logout}
        className="h-8 w-8 text-slate-500 hover:text-rose-600 hover:bg-rose-50 shrink-0"
      >
        <LogOut className="h-4 w-4" />
        <span className="sr-only">Log out</span>
      </Button>
    </div>
  );
}

function NavItems({ onClick }: { onClick?: () => void }) {
  const location = useLocation();

  return (
    <nav className="flex flex-col gap-1">
      {navItems.map((item) => {
        const isActive =
          item.path === "/"
            ? location.pathname === "/"
            : location.pathname.startsWith(item.path);
        return (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={onClick}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              isActive
                ? "bg-[#1e3a5f]/10 text-[#1e3a5f]"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </NavLink>
        );
      })}
    </nav>
  );
}

export function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile header */}
      <div className="lg:hidden flex items-center justify-between h-16 px-4 border-b bg-white sticky top-0 z-30">
        <Logo />
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <Menu className="h-5 w-5 text-slate-700" />
              <span className="sr-only">Open menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-0 border-r bg-white">
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between h-16 px-4 border-b">
                <Logo />
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => setOpen(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex-1 overflow-auto p-3">
                <NavItems onClick={() => setOpen(false)} />
              </div>
              <div className="p-4 border-t">
                <UserProfile />
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-64 h-screen sticky top-0 border-r bg-white">
        <div className="flex items-center h-16 px-5 border-b">
          <Logo />
        </div>
        <div className="flex-1 overflow-auto p-3">
          <NavItems />
        </div>
        <div className="p-4 border-t">
          <UserProfile />
        </div>
      </aside>
    </>
  );
}
