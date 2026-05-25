// 
import { Moon, Sun, Sparkles } from 'lucide-react';
import { useState } from 'react';

function Navbar() {

  const [theme, setTheme] = useState("dark");

  const toggleTheme = () => {

    const newTheme =
      theme === "dark"
      ? "light"
      : "dark";

    setTheme(newTheme);

    document.documentElement.classList.toggle(
      "dark"
    );
  };

  return (
    <nav className="border-b border-slate-200/80 bg-white/90 px-4 py-4 shadow-sm backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80 sm:px-6">

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">

        <div className="flex items-center gap-3">

          <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-900 text-white shadow-soft dark:bg-slate-100 dark:text-slate-950">

            <Sparkles className="h-6 w-6"/>

          </div>

          <div>

            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              UPYOG
            </p>

            <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Property Tax Dashboard
            </p>

          </div>

        </div>

        <button
          type="button"
          onClick={toggleTheme}
          className="inline-flex items-center gap-2 rounded-2xl border border-slate-300/80 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        >

          {theme==="dark"
           ? <Sun className="h-4 w-4"/>
           : <Moon className="h-4 w-4"/>}

          {theme==="dark"
            ? "Light Mode"
            : "Dark Mode"}

        </button>

      </div>

    </nav>
  );
}

export default Navbar;