"use client";

import { Button } from "@/components/ui/button";
import { useIsClient } from "@/hooks/use-is-client";
import { Loader2, MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";

export function DashboardNavbarTheme() {
  let isClient = useIsClient();
  let theme = useTheme();

  if (!isClient) {
    return (
      <Button disabled size="icon" variant="outline">
        <span className="sr-only">Theme</span>
        <Loader2 className="animate-spin" />
      </Button>
    );
  }

  return (
    <Button
      size="icon"
      variant="outline"
      onClick={() => theme.setTheme(theme.theme === "dark" ? "light" : "dark")}
    >
      <span className="sr-only">Theme</span>
      {theme.theme === "dark" ? <MoonIcon /> : <SunIcon />}
    </Button>
  );
}
