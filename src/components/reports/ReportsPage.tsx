import { useState, useMemo } from 'react';
import { Download } from 'lucide-react';
import { Transaction, Mitra } from '../../types';
import { formatRp } from '../../lib/utils';

interface ReportsPageProps {
  transactions: Transaction[];
  mitras: Mitra[];
  onPrint: () => void;
}

export const ReportsPage = ({ transactions, mitras, onPrint }: ReportsPageProps) => {
  const [filter, setFilter] = useState('all');

  const stats = useMemo(() => {
    const total = transactions.reduce((a, b) => a + b.amount, 0);
    const avg = transactions.length > 0 ? total / transactions.length : 0;
    return { total, avg, count: transactions.length };
  }, [transactions]);

  const getMitraName = (mitraId: string) => {
    return mitras.find((m) => m.id === mitraId)?.name || 'Unknown';
  };

  return (
    <div className="animate-fadeIn space-y-6 pb-20">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold">Laporan Performa & Statistik</h2>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2 bg-white dark:bg-gray-800 border rounded-xl outline-none"
          >
            <option value="all">Keseluruhan</option>
            <option value="today">Hari Ini</option>
            <option value="week">Minggu Ini</option>
            <option value="month">Bulan Ini</option>
            <option value="year">Tahun Ini</option>
          </select>
          <button
            onClick={onPrint}
            className="flex items-center justify-center gap-2 px-5 py-2 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition font-bold"
          >
            <Download size={18} /> Unduh PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border dark:border-gray-700">
          <p className="text-gray-500 text-sm mb-1">Total Pendapatan Bahan</p>
          <h4 className="text-2xl font-bold">{formatRp(stats.total)}</h4>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border dark:border-gray-700">
          <p className="text-gray-500 text-sm mb-1">Rata-rata Per Transaksi</p>
          <h4 className="text-2xl font-bold text-blue-600">{formatRp(stats.avg)}</h4>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border dark:border-gray-700">
          <p className="text-gray-500 text-sm mb-1">Volume Transaksi</p>
          <h4 className="text-2xl font-bold text-teal-600">{stats.count} Order</h4>
        </div>
      </div>

      <div
        id="master-report"
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border dark:border-gray-700 overflow-hidden p-6"
      >
        <h3 className="font-bold text-lg mb-6 border-b pb-4">
          Tabel Rekapitulasi Data {filter}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 dark:bg-gray-700/50">
              <tr className="text-xs uppercase font-bold text-gray-500">
                <th className="p-4">Tanggal</th>
                <th className="p-4">Mitra</th>
                <th className="p-4">Rincian Barang</th>
                <th className="p-4 text-right">Nominal</th>
                <th className="p-4 text-center">Poin</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {transactions.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-10 text-center text-gray-400 italic">
                    Belum ada transaksi
                  </td>
                </tr>
              ) : (
                transactions.map((t) => (
                  <tr
                    key={t.id}
                    className="border-b last:border-0 hover:bg-gray-50 dark:hover:bg-gray-700/50"
                  >
                    <td className="p-4">
                      {new Date(t.transaction_date).toLocaleDateString('id-ID')}
                    </td>
                    <td className="p-4 font-bold">{getMitraName(t.mitra_id)}</td>
                    <td className="p-4 italic text-gray-500">{t.items}</td>
                    <td className="p-4 text-right font-medium">{formatRp(t.amount)}</td>
                    <td className="p-4 text-center font-bold text-teal-600">
                      +{t.points_earned}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
            {transactions.length > 0 && (
              <tfoot className="bg-teal-50 dark:bg-teal-900/20 font-bold">
                <tr>
                  <td colSpan={3} className="p-4 text-right uppercase text-xs">
                    Total Akumulasi:
                  </td>
                  <td className="p-4 text-right text-teal-700">{formatRp(stats.total)}</td>
                  <td className="p-4 text-center text-teal-700">
                    {transactions.reduce((a, b) => a + b.points_earned, 0)} Pts
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>
    </div>
  );
};
