import { Switch, Route, Router as WouterRouter } from "wouter";
import { useHashLocation } from "wouter/use-hash-location";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { Sidebar } from "@/components/Sidebar";
import { LicenseGate } from "@/components/LicenseGate";
import Dashboard from "@/pages/Dashboard";
import DogList from "@/pages/DogList";
import DogForm from "@/pages/DogForm";
import DogProfile from "@/pages/DogProfile";
import { useTheme } from "@/hooks/useTheme";
import { createContext, useContext } from "react";

const queryClient = new QueryClient();

type ThemeContextType = { theme: "dark" | "light"; toggleTheme: () => void };
export const ThemeContext = createContext<ThemeContextType>({ theme: "dark", toggleTheme: () => {} });
export const useAppTheme = () => useContext(ThemeContext);

function Routes() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/dogs" component={DogList} />
      <Route path="/dogs/new" component={DogForm} />
      <Route path="/dogs/:id/newvisit" component={DogForm} />
      <Route path="/dogs/:id/edit" component={DogForm} />
      <Route path="/dogs/:id" component={DogProfile} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AppShell() {
  return (
    <div
      className="flex h-screen overflow-hidden font-sans selection:bg-cyan-500/30"
      style={{ background: "var(--app-bg)", color: "var(--text-primary)" }}
    >
      <div className="no-print h-full z-50">
        <Sidebar />
      </div>
      <main className="flex-1 overflow-y-auto w-full relative flex flex-col">
        <div className="flex-1">
          <Routes />
        </div>
        <footer className="no-print px-6 py-4 text-center space-y-1" style={{ borderTop: "1px solid var(--divider)", background: "var(--surface-subtle)" }}>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            Developed &amp; maintained by{" "}
            <span className="font-semibold" style={{ color: "var(--text-primary)" }}>FoobarDigital</span>
            {" "}— Pakistan's trusted partner in web &amp; app development, HMS, and POS solutions.
          </p>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            Contact us: <span className="font-medium" style={{ color: "var(--text-primary)" }}>03156303830</span>
            {" "}·{" "}
            <a href="https://foobardigital.com/" target="_blank" rel="noopener noreferrer" className="font-medium hover:underline" style={{ color: "var(--text-primary)" }}>
              foobardigital.com
            </a>
          </p>
        </footer>
      </main>
    </div>
  );
}

function App() {
  const { theme, toggleTheme } = useTheme();
  const isStandalone = import.meta.env.VITE_STANDALONE === "true";

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          {isStandalone ? (
            <LicenseGate>
              <WouterRouter hook={useHashLocation}>
                <AppShell />
              </WouterRouter>
            </LicenseGate>
          ) : (
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
              <AppShell />
            </WouterRouter>
          )}
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeContext.Provider>
  );
}

export default App;
