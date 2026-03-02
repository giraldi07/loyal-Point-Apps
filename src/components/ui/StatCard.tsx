import { ReactNode } from 'react';

interface StatCardProps {
  icon: ReactNode;
  label: string;
  value: string | number;
  color: 'blue' | 'teal' | 'orange' | 'purple';
}

export const StatCard = ({ icon, label, value, color }: StatCardProps) => {
  const colors = {
    blue: 'border-blue-100 dark:border-blue-900 bg-blue-50 dark:bg-blue-900/20',
    teal: 'border-teal-100 dark:border-teal-900 bg-teal-50 dark:bg-teal-900/20',
    orange: 'border-orange-100 dark:border-orange-900 bg-orange-50 dark:bg-orange-900/20',
    purple: 'border-purple-100 dark:border-purple-900 bg-purple-50 dark:bg-purple-900/20',
  };

  return (
    <div className={`p-6 rounded-3xl border ${colors[color]} shadow-sm transition hover:shadow-md animate-fadeIn`}>
      <div className="bg-white dark:bg-gray-800 w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm mb-4">
        {icon}
      </div>
      <p className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">{label}</p>
      <h4 className="text-2xl font-black mt-1">{value}</h4>
    </div>
  );
};
