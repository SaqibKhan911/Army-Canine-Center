import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  Dog, 
  PlusCircle, 
  Menu,
  X,
  Sun,
  Moon
} from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { useAppTheme } from "@/App";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: Dog, label: "Record / History", href: "/dogs" },
  { icon: PlusCircle, label: "New Entry", href: "/dogs/new" }
];

export function Sidebar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useAppTheme();

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <>
      <Button 
        variant="ghost" 
        size="icon" 
        className="md:hidden fixed top-4 left-4 z-50 text-foreground"
        onClick={toggleSidebar}
      >
        <Menu className="h-6 w-6" />
      </Button>

      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden" 
          onClick={toggleSidebar}
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-64 transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:flex-shrink-0 flex flex-col",
          "border-r",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
        style={{
          background: "var(--sidebar-bg)",
          borderColor: "var(--divider)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)"
        }}
      >
        <div
          className="h-16 flex items-center justify-between px-6"
          style={{ borderBottom: "1px solid var(--divider)" }}
        >
          <h1 className="font-bold text-lg text-gradient tracking-wider">K9 HMS</h1>
          <Button variant="ghost" size="icon" className="md:hidden text-foreground" onClick={toggleSidebar}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <nav className="flex-1 py-6 px-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.href || (item.href !== "/" && location.startsWith(item.href));
            
            return (
              <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                <div className={cn(
                  "flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 group cursor-pointer",
                  isActive 
                    ? "bg-primary/15 text-primary border border-primary/25 shadow-sm" 
                    : "text-muted-foreground hover:bg-accent/10 hover:text-foreground"
                )}>
                  <Icon className={cn("h-5 w-5 mr-3 flex-shrink-0", isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
                  <span className="font-medium text-sm">{item.label}</span>
                </div>
              </Link>
            );
          })}
        </nav>

        <div
          className="p-4"
          style={{ borderTop: "1px solid var(--divider)" }}
        >
          <button
            onClick={toggleTheme}
            className={cn(
              "w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all duration-200",
              "text-muted-foreground hover:text-foreground hover:bg-accent/10 cursor-pointer"
            )}
            data-testid="button-toggle-theme"
          >
            <div className="flex items-center gap-2 text-xs font-medium">
              {theme === "dark" ? <Moon className="h-4 w-4 text-blue-400" /> : <Sun className="h-4 w-4 text-amber-500" />}
              <span>{theme === "dark" ? "Dark Mode" : "Light Mode"}</span>
            </div>
            <div className={cn(
              "w-10 h-5 rounded-full transition-colors relative flex-shrink-0",
              theme === "dark" ? "bg-blue-600" : "bg-amber-400"
            )}>
              <div className={cn(
                "absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform",
                theme === "dark" ? "left-0.5" : "left-5"
              )} />
            </div>
          </button>
          <p className="text-xs text-muted-foreground px-3 mt-2">K9 Medical Systems v1.0</p>

          <div
            className="mt-3 px-3 pt-3"
            style={{ borderTop: "1px solid var(--divider)" }}
          >
            <p className="text-[10px] text-muted-foreground leading-relaxed">
              Developed & maintained by{" "}
              <a
                href="https://foobardigital.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary hover:underline"
              >
                FoobarDigital
              </a>
            </p>
            <p className="text-[10px] text-muted-foreground mt-0.5">
              Pakistan's trusted partner in web & app development, HMS, and POS solutions.
            </p>
            <p className="text-[10px] text-muted-foreground mt-1">
              <a href="tel:03156303830" className="hover:text-primary transition-colors">03156303830</a>
              {" · "}
              <a
                href="https://foobardigital.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                foobardigital.com
              </a>
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
