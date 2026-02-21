import { Moon, Sun } from "lucide-react";

function ThemeToggle({ darkMode, setDarkMode }) {
  return (
    <div className="flex justify-end mb-4">
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="flex items-center gap-2 px-4 py-2 rounded-md shadow bg-gray-800 text-white hover:opacity-90 transition"
      >
        {darkMode ? (
          <>
            <Sun size={18} /> Light Mode
          </>
        ) : (
          <>
            <Moon size={18} /> Dark Mode
          </>
        )}
      </button>
    </div>
  );
}

export default ThemeToggle;