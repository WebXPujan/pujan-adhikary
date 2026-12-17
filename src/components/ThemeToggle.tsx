
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { Toggle } from "@/components/ui/toggle";
import { motion } from "framer-motion";

export function ThemeToggle() {
  const { theme, setTheme, isThemeLocked } = useTheme();

  if (isThemeLocked) return null;

  return (
    <Toggle
      aria-label="Toggle theme"
      className="aspect-square h-11 w-11 md:h-10 md:w-10 rounded-full p-0 flex items-center justify-center"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
    >
      <motion.div
        className="flex items-center justify-center"
        initial={{ rotate: 0 }}
        animate={{ rotate: theme === "dark" ? 360 : 0 }}
        transition={{ duration: 0.5 }}
      >
        {theme === "dark" ? (
          <Moon className="h-5 w-5" />
        ) : (
          <Sun className="h-5 w-5" />
        )}
      </motion.div>
    </Toggle>
  );
}
