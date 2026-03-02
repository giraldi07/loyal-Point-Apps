import { Home, Users, ShoppingCart, Gift, Settings, TrendingUp, LogOut, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ReactNode } from 'react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
  onLogout: () => void;
}

interface NavBtnProps {
  icon: ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
  collapsed: boolean;
}

const NavBtn = ({ icon, label, active, onClick, collapsed }: NavBtnProps) => {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 p-3 rounded-xl transition group ${
        active
          ? 'bg-teal-600 text-white shadow-lg shadow-teal-600/20'
          : 'text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-teal-600'
      } ${collapsed ? 'justify-center' : ''}`}
      title={collapsed ? label : ''}
    >
      <div className={active ? 'text-white' : 'group-hover:text-teal-600'}>{icon}</div>
      {!collapsed && <span className="font-semibold">{label}</span>}
    </button>
  );
};

export const Sidebar = ({
  activeTab,
  setActiveTab,
  isCollapsed,
  setIsCollapsed,
  isMobileOpen,
  setIsMobileOpen,
  onLogout,
}: SidebarProps) => {
  return (
    <>
      <aside
        className={`${
          isCollapsed ? 'w-20' : 'w-64'
        } hidden md:flex flex-col bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transition-all duration-300`}
      >
        <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center gap-2 font-bold text-teal-600 dark:text-teal-400">
              <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center text-white">
                S
              </div>
              <span className="text-xl tracking-tight">
                SINTEA <span className="text-gray-400 font-light">PRO</span>
              </span>
            </div>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 mx-auto"
          >
            {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          <NavBtn
            icon={<Home size={22} />}
            label="Dashboard"
            active={activeTab === 'dashboard'}
            onClick={() => setActiveTab('dashboard')}
            collapsed={isCollapsed}
          />
          <NavBtn
            icon={<ShoppingCart size={22} />}
            label="Transaksi"
            active={activeTab === 'transaction'}
            onClick={() => setActiveTab('transaction')}
            collapsed={isCollapsed}
          />
          <NavBtn
            icon={<Users size={22} />}
            label="Daftar Mitra"
            active={activeTab === 'mitra'}
            onClick={() => setActiveTab('mitra')}
            collapsed={isCollapsed}
          />
          <NavBtn
            icon={<Gift size={22} />}
            label="Kampanye"
            active={activeTab === 'campaign'}
            onClick={() => setActiveTab('campaign')}
            collapsed={isCollapsed}
          />
          <NavBtn
            icon={<TrendingUp size={22} />}
            label="Laporan"
            active={activeTab === 'reports'}
            onClick={() => setActiveTab('reports')}
            collapsed={isCollapsed}
          />
        </nav>

        <div className="p-3 border-t border-gray-100 dark:border-gray-700">
          <NavBtn
            icon={<Settings size={22} />}
            label="Pengaturan"
            active={activeTab === 'settings'}
            onClick={() => setActiveTab('settings')}
            collapsed={isCollapsed}
          />
          <button
            onClick={onLogout}
            className={`w-full flex items-center gap-3 p-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition ${
              isCollapsed ? 'justify-center' : ''
            }`}
          >
            <LogOut size={22} />
            {!isCollapsed && <span className="font-medium">Keluar</span>}
          </button>
        </div>
      </aside>

      {isMobileOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setIsMobileOpen(false)}
          ></div>
          <div className="relative w-64 h-full bg-white dark:bg-gray-800 p-4 shadow-xl">
            <div className="flex justify-between items-center mb-8 border-b pb-4">
              <span className="font-bold text-teal-600">SINTEA PRO</span>
              <button onClick={() => setIsMobileOpen(false)}>
                <X />
              </button>
            </div>
            <nav className="space-y-4">
              <button
                onClick={() => {
                  setActiveTab('dashboard');
                  setIsMobileOpen(false);
                }}
                className="flex items-center gap-3 w-full p-2"
              >
                <Home /> Dashboard
              </button>
              <button
                onClick={() => {
                  setActiveTab('transaction');
                  setIsMobileOpen(false);
                }}
                className="flex items-center gap-3 w-full p-2"
              >
                <ShoppingCart /> Transaksi
              </button>
              <button
                onClick={() => {
                  setActiveTab('mitra');
                  setIsMobileOpen(false);
                }}
                className="flex items-center gap-3 w-full p-2"
              >
                <Users /> Mitra
              </button>
              <button
                onClick={() => {
                  setActiveTab('campaign');
                  setIsMobileOpen(false);
                }}
                className="flex items-center gap-3 w-full p-2"
              >
                <Gift /> Kampanye
              </button>
              <button
                onClick={() => {
                  setActiveTab('reports');
                  setIsMobileOpen(false);
                }}
                className="flex items-center gap-3 w-full p-2"
              >
                <TrendingUp /> Laporan
              </button>
              <button
                onClick={() => {
                  setActiveTab('settings');
                  setIsMobileOpen(false);
                }}
                className="flex items-center gap-3 w-full p-2"
              >
                <Settings /> Pengaturan
              </button>
              <button
                onClick={onLogout}
                className="flex items-center gap-3 w-full p-2 text-red-500"
              >
                <LogOut /> Keluar
              </button>
            </nav>
          </div>
        </div>
      )}
    </>
  );
};
