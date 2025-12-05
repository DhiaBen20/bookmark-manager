import { useBookmarks, type Theme } from "@/store";
import { Moon, Sun } from "lucide-react";
import { useEffect } from "react";
import { Button } from "./ui/button";

function applyTheme(theme: Theme) {
    document.documentElement.classList.toggle("dark", theme === "dark");
}

export default function ThemeSwitcher() {
    const theme = useBookmarks((s) => s.theme);
    const setTheme = useBookmarks((s) => s.setTheme);
    const toggleTheme = useBookmarks((s) => s.toggleTheme);

    useEffect(() => {
        const media = window.matchMedia("(prefers-color-scheme: dark)");
        const matchedTheme: Theme = media.matches ? "dark" : "light";

        applyTheme(matchedTheme);
        setTheme(matchedTheme);
    }, [setTheme]);

    return (
        <Button
            variant="outline"
            onClick={() => {
                const nextTheme = theme === "light" ? "dark" : "light";
                applyTheme(nextTheme);
                toggleTheme();
            }}
        >
            {theme === "dark" && <Sun />}
            {theme === "light" && <Moon />}
        </Button>
    );
}
