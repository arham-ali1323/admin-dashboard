import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

function Settings() {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="space-y-4 md:space-y-6 max-w-xl">
      <div>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">Settings</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Manage your account and application preferences.
        </p>
      </div>
      <section className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 px-4 py-4 shadow-sm space-y-3">
        <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100">Profile</h3>
        <div className="flex items-center gap-3">
          <img
            src={user?.avatarUrl}
            alt={user?.name}
            className="h-10 w-10 rounded-full border border-gray-200 dark:border-gray-700"
          />
          <div className="text-sm">
            <div className="font-medium text-gray-900 dark:text-gray-100">{user?.name}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">{user?.email}</div>
            <div className="text-[11px] text-gray-400 dark:text-gray-500">{user?.role}</div>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 px-4 py-4 shadow-sm space-y-3">
        <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100">Appearance</h3>
        <div className="flex items-center justify-between text-sm">
          <div>
            <div className="font-medium text-gray-900 dark:text-gray-100">Theme</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Switch between light and dark mode.</div>
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-md border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-950/80 px-3 py-1.5 text-xs font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            Current: {theme === 'light' ? 'Light' : 'Dark'}
          </button>
        </div>
      </section>
    </div>
  );
}

export default Settings;
