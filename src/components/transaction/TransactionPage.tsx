import { useState, useEffect } from 'react';
import { ShoppingCart } from 'lucide-react';
import { Mitra } from '../../types';
import { calculatePoints, formatRp } from '../../lib/utils';
import { SmallLoadingSpinner } from '../ui/LoadingSpinner';

interface TransactionPageProps {
  mitras: Mitra[];
  onSubmit: (data: { mitra_id: string; amount: string; items: string }) => Promise<void>;
}

export const TransactionPage = ({ mitras, onSubmit }: TransactionPageProps) => {
  const [loading, setLoading] = useState(false);
  const [selectedMitraId, setSelectedMitraId] = useState('');
  const [amount, setAmount] = useState('');
  const [items, setItems] = useState('');
  const [points, setPoints] = useState(0);

  useEffect(() => {
    const num = parseInt(amount.replace(/[^0-9]/g, '') || '0');
    setPoints(calculatePoints(num));
  }, [amount]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMitraId || !amount) return;

    setLoading(true);
    try {
      await onSubmit({
        mitra_id: selectedMitraId,
        amount,
        items,
      });

      setAmount('');
      setItems('');
      setSelectedMitraId('');
    } finally {
      setLoading(false);
    }
  };

  const numericAmount = parseInt(amount.replace(/[^0-9]/g, '') || '0');

  return (
    <div className="max-w-4xl animate-fadeIn space-y-6">
      <div className="bg-white dark:bg-gray-800 p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-teal-600">
          <ShoppingCart /> Input Pembelanjaan
        </h3>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-1">Pilih Mitra *</label>
              <select
                required
                value={selectedMitraId}
                onChange={(e) => setSelectedMitraId(e.target.value)}
                className="w-full p-3 bg-gray-50 dark:bg-gray-700 border rounded-xl outline-none focus:ring-2 focus:ring-teal-500 transition"
              >
                <option value="">-- Pilih Mitra --</option>
                {mitras.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} (+{m.phone})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Nominal Belanja (Rp) *</label>
              <input
                required
                type="text"
                value={amount}
                onChange={(e) => {
                  const num = parseInt(e.target.value.replace(/[^0-9]/g, '') || '0');
                  setAmount(num.toLocaleString('id-ID'));
                }}
                className="w-full p-3 bg-gray-50 dark:bg-gray-700 border rounded-xl outline-none focus:ring-2 focus:ring-teal-500 font-bold"
                placeholder="500,000"
              />
              <p className="text-xs text-gray-400 mt-1">Format otomatis: titik sebagai pemisah ribuan</p>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Rincian Barang</label>
            <textarea
              value={items}
              onChange={(e) => setItems(e.target.value)}
              className="w-full p-3 bg-gray-50 dark:bg-gray-700 border rounded-xl outline-none focus:ring-2 focus:ring-teal-500"
              placeholder="Contoh: 10 Pack Bubuk Premium, 5 Galon Gula, 1000 Cup"
              rows={2}
            ></textarea>
          </div>
          <div className="bg-gradient-to-r from-teal-50 to-cyan-50 dark:from-teal-900/30 dark:to-cyan-900/30 p-6 rounded-2xl border-2 border-teal-100 dark:border-teal-800">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <span className="font-bold text-teal-800 dark:text-teal-400 block mb-1">
                  Total Poin yang akan diberikan:
                </span>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Nilai Belanja: {formatRp(numericAmount)}
                </p>
              </div>
              <span className="text-4xl font-black text-teal-600">{points} PTS</span>
            </div>
          </div>
          <button
            type="submit"
            disabled={loading || !selectedMitraId || !amount}
            className="w-full py-4 bg-teal-600 text-white font-bold rounded-2xl shadow-lg hover:bg-teal-700 disabled:bg-gray-400 transition transform active:scale-95"
          >
            {loading ? <SmallLoadingSpinner /> : 'Simpan & Update Poin'}
          </button>
        </form>
      </div>
    </div>
  );
};
