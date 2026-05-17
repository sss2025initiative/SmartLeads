import React from 'react';
import { Menu, Moon, Sun, LogOut } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';

interface HeaderProps {
  onMenuToggle: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuToggle }) => {
  const { logout, user } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-surface-900/80 backdrop-blur-xl border-b border-surface-200 dark:border-surface-700">
      <div className="flex items-center justify-between px-4 sm:px-6 py-3">
        {/* Left: Menu toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuToggle}
            className="p-2 rounded-lg text-surface-500 hover:text-surface-700 hover:bg-surface-100
              dark:text-surface-400 dark:hover:text-surface-200 dark:hover:bg-surface-800
              transition-colors lg:hidden"
            aria-label="Toggle menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          {user && (
            <div className="hidden sm:block">
              <p className="text-sm text-surface-500 dark:text-surface-400">
                Welcome back,{' '}
                <span className="font-semibold text-surface-900 dark:text-white">
                  {user.name}
                </span>
              </p>
            </div>
          )}
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-surface-500 hover:text-surface-700 hover:bg-surface-100
              dark:text-surface-400 dark:hover:text-surface-200 dark:hover:bg-surface-800
              transition-all duration-200"
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
          >
            {isDark ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>

          {/* Logout */}
          <button
            onClick={logout}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium
              text-surface-500 hover:text-red-600 hover:bg-red-50
              dark:text-surface-400 dark:hover:text-red-400 dark:hover:bg-red-900/20
              transition-all duration-200"
            title="Logout"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
