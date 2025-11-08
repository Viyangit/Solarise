import { useCallback, type MouseEvent } from "react";
import { Sun, Compass, LogIn, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Navigation = () => {
  const handleHowItWorksClick = useCallback((event: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    event.preventDefault();
    const section = document.getElementById("how-it-works");
    section?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <nav className="sticky top-0 z-50 glassmorphic shadow-soft transition-smooth hover:shadow-elevation">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-primary to-accent rounded-full p-2 shadow-glow transition-smooth hover:scale-105">
            <Sun className="h-6 w-6 text-white" />
          </div>
          <div className="transition-smooth hover:translate-y-[-2px]">
            <h1 className="text-2xl font-bold text-forest leading-none">SolARise</h1>
            <p className="text-xs text-muted-foreground">Solar Rooftop Analyzer</p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-3 text-sm font-medium text-forest">
          <button
            onClick={handleHowItWorksClick}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-transparent transition-smooth hover:bg-muted hover:-translate-y-0.5 focus-visible:outline-none focus-visible:focus-ring"
            aria-label="Learn how SolARise works"
          >
            <Compass className="h-4 w-4 text-secondary" />
            How It Works
          </button>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="gap-2 hover:-translate-y-0.5"
          >
            <a href="/login" aria-label="Log in to your SolARise account">
              <LogIn className="h-4 w-4" />
              <span className="hidden sm:inline">Log in</span>
            </a>
          </Button>
          <Button
            asChild
            size="sm"
            className="gap-2 hover:-translate-y-0.5"
          >
            <a href="/signup" aria-label="Create a new SolARise account">
              <UserPlus className="h-4 w-4" />
              <span>Get Started</span>
            </a>
          </Button>
        </div>
      </div>
    </nav>
  );
};
