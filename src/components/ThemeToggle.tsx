import { Sun, Moon } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

export function ThemeToggle() {
  const lightTheme = useAppStore((s) => s.lightTheme);
  const toggleTheme = useAppStore((s) => s.toggleTheme);
  return (
    <button
      onClick={toggleTheme}
      className="fixed top-6 right-6 z-50 flex items-center gap-2 px-3 py-2 rounded-full bg-black/40 hover:bg-black/50 backdrop-blur-md border border-white/10 text-white transition-colors"
      aria-label="Toggle light theme"
    >
      {lightTheme ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
      <span className="text-sm">{lightTheme ? 'Light' : 'Dark'}</span>
    </button>
  );
}
