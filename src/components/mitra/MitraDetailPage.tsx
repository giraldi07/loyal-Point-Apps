import { ChevronLeft, Printer } from 'lucide-react';
import { Mitra, Transaction } from '../../types';
import { formatRp, getTierColor } from '../../lib/utils';

interface MitraDetailPageProps {
  mitra: Mitra;
  transactions: Transaction[];
  onBack: () => void;
  onPrint: () => void;
}

export const MitraDetailPage = ({ mitra, transactions, onBack, onPrint }: MitraDetailPageProps) => {
  const mitraTransactions = transactions.filter((t) => t.mitra_id === mitra.id);

  return (
    <div className="animate-fadeIn space-y-6 pb-20">
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={onBack}
          className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition"
        >
          <ChevronLeft />
        </button>
        <h2 className="text-2xl font-bold">Detail Profil: {mitra.name}</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border dark:border-gray-700">
          <div className="w-20 h-20 bg-teal-100 text-teal-700 rounded-2xl flex items-center justify-center font-bold text-3xl mb-4 mx-auto uppercase">
            {mitra.name.charAt(0)}
          </div>
          <div className="text-center space-y-1">
            <h3 className="text-xl font-bold">{mitra.name}</h3>
            <p className="text-gray-500">
              Mitra sejak {new Date(mitra.join_date).toLocaleDateString('id-ID')}
            </p>
            <div className="pt-4 flex justify-center gap-2 flex-wrap">
              <span className="px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-xs font-bold">
                {mitra.status === 'active' ? 'Aktif' : 'Nonaktif'}
              </span>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${getTierColor(mitra.tier)}`}>
                {mitra.tier.toUpperCase()} Tier
              </span>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">No. HP</span>
              <span className="font-medium">+{mitra.phone}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Email</span>
              <span className="font-medium">{mitra.email || '-'}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Status</span>
              <span
                className={`font-bold ${
                  mitra.status === 'active' ? 'text-green-500' : 'text-red-500'
                }`}
              >
                {mitra.status === 'active' ? 'AKTIF' : 'NONAKTIF'}
              </span>
            </div>
          </div>
        </div>

        <div className="md:col-span-2 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-teal-600 text-white p-6 rounded-2xl shadow-lg">
              <p className="text-sm opacity-80 mb-1">Total Poin Saat Ini</p>
              <h4 className="text-3xl font-bold">
                {mitra.points.toLocaleString()} <span className="text-lg font-light">PTS</span>
              </h4>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border dark:border-gray-700">
              <p className="text-sm text-gray-500 mb-1">Total Akumulasi Belanja</p>
              <h4 className="text-2xl font-bold text-teal-600">{formatRp(mitra.total_spent)}</h4>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border dark:border-gray-700 overflow-hidden">
            <div className="p-5 border-b flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-gray-50 dark:bg-gray-700/50">
              <h3 className="font-bold">Histori Belanja & Rincian</h3>
              <button
                onClick={onPrint}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg text-sm font-medium hover:bg-black transition"
              >
                <Printer size={16} /> Cetak Histori
              </button>
            </div>
            <div className="p-6 overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-xs text-gray-400 border-b uppercase">
                    <th className="pb-4">Tanggal</th>
                    <th className="pb-4">Barang</th>
                    <th className="pb-4 text-right">Total</th>
                    <th className="pb-4 text-center">Poin</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {mitraTransactions.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="py-10 text-center text-gray-400 italic">
                        Belum ada transaksi terekam.
                      </td>
                    </tr>
                  ) : (
                    mitraTransactions.map((h) => (
                      <tr key={h.id} className="border-b last:border-0">
                        <td className="py-4 whitespace-nowrap">
                          {new Date(h.transaction_date).toLocaleDateString('id-ID')}
                        </td>
                        <td className="py-4 pr-4">{h.items}</td>
                        <td className="py-4 text-right font-medium">{formatRp(h.amount)}</td>
                        <td className="py-4 text-center font-bold text-teal-600">
                          +{h.points_earned}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
