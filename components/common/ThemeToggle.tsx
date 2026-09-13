"use client";

import React, { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, Laptop, Check } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

const emptySubscribe = () => () => {};

function useMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();

  if (!mounted) {
    return (
      <Button
        variant="outline"
        size="sm"
        className={`w-10 h-10 p-0 rounded-xl border-border bg-card/60 text-muted-foreground ${className}`}
        aria-label="Toggle theme"
      >
        <Sun className="w-4 h-4" />
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={`relative flex items-center justify-center w-10 h-10 rounded-xl border border-border bg-card hover:bg-muted text-foreground transition-colors cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-primary ${className}`}
        aria-label="Toggle theme"
      >
        <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 text-amber-500" />
        <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 text-primary" />
        <span className="sr-only">Toggle theme</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-36 bg-card border-border p-1.5 rounded-xl shadow-xl z-50"
      >
        <DropdownMenuItem
          onClick={() => setTheme("light")}
          className={`flex items-center justify-between px-3 py-2 text-xs font-bold rounded-lg hover:bg-muted cursor-pointer transition-colors ${
            theme === "light" ? "text-primary bg-primary/10" : "text-foreground"
          }`}
        >
          <div className="flex items-center gap-2">
            <Sun className="w-4 h-4 text-amber-500" />
            <span>Light</span>
          </div>
          {theme === "light" && <Check className="w-3.5 h-3.5 text-primary" />}
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => setTheme("dark")}
          className={`flex items-center justify-between px-3 py-2 text-xs font-bold rounded-lg hover:bg-muted cursor-pointer transition-colors ${
            theme === "dark" ? "text-primary bg-primary/10" : "text-foreground"
          }`}
        >
          <div className="flex items-center gap-2">
            <Moon className="w-4 h-4 text-primary" />
            <span>Dark</span>
          </div>
          {theme === "dark" && <Check className="w-3.5 h-3.5 text-primary" />}
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => setTheme("system")}
          className={`flex items-center justify-between px-3 py-2 text-xs font-bold rounded-lg hover:bg-muted cursor-pointer transition-colors ${
            theme === "system" ? "text-primary bg-primary/10" : "text-foreground"
          }`}
        >
          <div className="flex items-center gap-2">
            <Laptop className="w-4 h-4 text-muted-foreground" />
            <span>System</span>
          </div>
          {theme === "system" && <Check className="w-3.5 h-3.5 text-primary" />}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function MobileThemeSelector() {
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();

  if (!mounted) return null;

  return (
    <div className="space-y-1.5">
      <span className="text-[10px] font-extrabold uppercase tracking-widest text-muted-foreground block px-3 py-1">
        Appearance
      </span>
      <div className="grid grid-cols-3 gap-1 bg-background border border-border p-1 rounded-xl">
        <button
          type="button"
          onClick={() => setTheme("light")}
          className={`py-2 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-all ${
            theme === "light"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Sun className="w-3.5 h-3.5" /> Light
        </button>
        <button
          type="button"
          onClick={() => setTheme("dark")}
          className={`py-2 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-all ${
            theme === "dark"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Moon className="w-3.5 h-3.5" /> Dark
        </button>
        <button
          type="button"
          onClick={() => setTheme("system")}
          className={`py-2 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-all ${
            theme === "system"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Laptop className="w-3.5 h-3.5" /> System
        </button>
      </div>
    </div>
  );
}
