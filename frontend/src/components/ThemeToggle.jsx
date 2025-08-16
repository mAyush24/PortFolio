import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { Button } from './ui/button';

const ThemeToggle = ({ className = '' }) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      className={`w-9 h-9 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ${className}`}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      {isDark ? (
        <Sun className="h-4 w-4 text-slate-600 dark:text-slate-300" />
      ) : (
        <Moon className="h-4 w-4 text-slate-600 dark:text-slate-300" />
      )}
    </Button>
  );
};

export default ThemeToggle;