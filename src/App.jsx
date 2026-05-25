import { useEffect, useMemo, useState } from 'react';
import Dashboard from './pages/Dashboard.jsx';
import Navbar from './components/Navbar.jsx';
import { AiProvider } from './utils/aiContext.jsx';
import { parseThemeFromSystem } from './utils/dataHelpers.js';

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const initial = parseThemeFromSystem();
    setTheme(initial);
    document.documentElement.classList.toggle('dark', initial === 'dark');
  }, []);

  const toggleTheme = () => {
    setTheme((current) => {
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.classList.toggle('dark', next === 'dark');
      return next;
    });
  };

  const providerValue = useMemo(() => ({ theme, toggleTheme }), [theme]);

  return (
    <AiProvider value={providerValue}>
      <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
        <Navbar />
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <Dashboard />
        </main>
      </div>
    </AiProvider>
  );
}

export default App;
