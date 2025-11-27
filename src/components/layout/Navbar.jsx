import React from 'react';
import { Bell, Menu } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

function Navbar({ onToggleSidebar }) {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  return (
    <header className="flex h-16 items-center justify-between border-b border-gray-200 dark:border-gray-800 bg-white/70 dark:bg-gray-900/70 backdrop-blur px-4 md:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
          onClick={onToggleSidebar}
        >
          <Menu className="h-5 w-5" />
        </button>
        <h1 className="text-lg font-semibold tracking-tight text-gray-900 dark:text-gray-100">
          Dashboard
        </h1>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="relative rounded-full p-2 text-gray-500 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute -top-0.5 -right-0.5 inline-flex h-2 w-2 rounded-full bg-red-500" />
        </button>
        <button
          type="button"
          onClick={toggleTheme}
          className="rounded-full border border-gray-200 dark:border-gray-700 px-2 py-1 text-xs text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          {theme === 'light' ? 'Dark' : 'Light'}
        </button>
        {user && (
          <div className="flex items-center gap-2">
            <img
              src={user.avatarUrl}
              alt={user.name}
              className="h-8 w-8 rounded-full border border-gray-200 dark:border-gray-700"
            />
            <div className="hidden sm:flex flex-col text-xs text-gray-700 dark:text-gray-200">
              <span className="font-medium leading-tight">{user.name}</span>
              <button
                type="button"
                className="text-[11px] text-indigo-600 hover:underline dark:text-indigo-300"
                onClick={logout}
              >
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;
