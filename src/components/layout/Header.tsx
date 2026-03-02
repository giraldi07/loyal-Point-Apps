import { Menu, Moon, Sun } from 'lucide-react';
import { User } from '../../types';

interface HeaderProps {
  activeTab: string;
  user: User | null;
  isDarkMode: boolean;
  setIsDarkMode: (dark: boolean) => void;
  onMenuClick: () => void;
}

export const Header = ({ activeTab, user, isDarkMode, setIsDarkMode, onMenuClick }: HeaderProps) => {
  return (
    <header className="h-16 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-4 md:px-6 z-10">
      <div className="flex items-center gap-4">
        <button onClick={onMenuClick} className="md:hidden">
          <Menu />
        </button>
        <h1 className="font-bold text-lg capitalize">{activeTab}</h1>
      </div>
      <div className="flex items-center gap-4">
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition"
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <div className="flex items-center gap-3 pl-4 border-l border-gray-200 dark:border-gray-700">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold">{user?.name || user?.email}</p>
            <p className="text-xs text-gray-500">{user?.role || 'Owner'}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-teal-600 flex items-center justify-center text-white font-bold">
            {user?.name?.charAt(0)?.toUpperCase() || user?.email?.charAt(0)?.toUpperCase() || 'U'}
          </div>
        </div>
      </div>
    </header>
  );
};
