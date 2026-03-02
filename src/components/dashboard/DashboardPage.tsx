import { useEffect, useState } from 'react';
import { TrendingUp, Users, Award, Gift } from 'lucide-react';
import { Mitra, Transaction, Campaign } from '../../types';
import { StatCard } from '../ui/StatCard';
import { formatRp } from '../../lib/utils';

interface DashboardPageProps {
  mitras: Mitra[];
  transactions: Transaction[];
  campaigns: Campaign[];
}

export const DashboardPage = ({ mitras, transactions, campaigns }: DashboardPageProps) => {
  const [stats, setStats] = useState({
    totalRevenue: 0,
    activeMitras: 0,
    totalPoints: 0,
    activeCampaigns: 0,
  });

  useEffect(() => {
    const totalRevenue = transactions.reduce((acc, curr) => acc + curr.amount, 0);
    const activeMitras = mitras.length;
    const totalPoints = mitras.reduce((a, b) => a + b.points, 0);
    const activeCampaigns = campaigns.filter((c) => c.status === 'active').length;

    setStats({ totalRevenue, activeMitras, totalPoints, activeCampaigns });
  }, [mitras, transactions, campaigns]);

  const topMitras = [...mitras].sort((a, b) => b.points - a.points).slice(0, 3);
  const recentTransactions = [...transactions].slice(0, 5);

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <StatCard
          icon={<TrendingUp className="text-blue-500" />}
          label="Total Penjualan"
          value={formatRp(stats.totalRevenue)}
          color="blue"
        />
        <StatCard
          icon={<Users className="text-teal-500" />}
          label="Total Mitra"
          value={stats.activeMitras}
          color="teal"
        />
        <StatCard
          icon={<Award className="text-orange-500" />}
          label="Poin Beredar"
          value={stats.totalPoints.toLocaleString()}
          color="orange"
        />
        <StatCard
          icon={<Gift className="text-purple-500" />}
          label="Kampanye Aktif"
          value={stats.activeCampaigns}
          color="purple"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-4 md:p-6">
          <h3 className="font-bold text-lg mb-4">Transaksi Terakhir</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-xs uppercase text-gray-400 border-b">
                  <th className="pb-3">Mitra</th>
                  <th className="pb-3">Nominal</th>
                  <th className="pb-3">Poin</th>
                  <th className="pb-3">Tgl</th>
                </tr>
              </thead>
              <tbody>
                {recentTransactions.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-10 text-center text-gray-400 italic">
                      Belum ada transaksi
                    </td>
                  </tr>
                ) : (
                  recentTransactions.map((t) => {
                    const mitra = mitras.find((m) => m.id === t.mitra_id);
                    return (
                      <tr
                        key={t.id}
                        className="border-b last:border-0 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition"
                      >
                        <td className="py-4 font-medium">{mitra?.name || 'Unknown'}</td>
                        <td className="py-4">{formatRp(t.amount)}</td>
                        <td className="py-4 font-bold text-teal-600">+{t.points_earned}</td>
                        <td className="py-4 text-gray-500 text-xs">
                          {new Date(t.transaction_date).toLocaleDateString('id-ID')}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-4 md:p-6">
          <h3 className="font-bold text-lg mb-4">Top 3 Mitra Loyal</h3>
          <div className="space-y-6">
            {topMitras.length === 0 ? (
              <p className="text-center text-gray-400 italic py-10">Belum ada mitra</p>
            ) : (
              topMitras.map((m, idx) => (
                <div key={m.id} className="flex items-center gap-4">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                      idx === 0
                        ? 'bg-yellow-500'
                        : idx === 1
                        ? 'bg-gray-400'
                        : 'bg-orange-400'
                    }`}
                  >
                    {idx + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold truncate">{m.name}</p>
                    <p className="text-xs text-gray-500">{m.points.toLocaleString()} Poin</p>
                  </div>
                  <div className="h-2 w-20 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-teal-500"
                      style={{ width: `${Math.min(100, (m.points / 2500) * 100)}%` }}
                    ></div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
