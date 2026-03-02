import { useState } from 'react';
import { Mitra } from '../../types';
import { SmallLoadingSpinner } from '../ui/LoadingSpinner';

interface MitraFormProps {
  initialData?: Mitra;
  onSubmit: (data: { name: string; phone: string; email: string }) => Promise<void>;
  onCancel: () => void;
}

export const MitraForm = ({ initialData, onSubmit, onCancel }: MitraFormProps) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    phone: initialData?.phone || '',
    email: initialData?.email || '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit(formData);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Nama Mitra *</label>
        <input
          type="text"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full p-3 bg-gray-50 dark:bg-gray-700 border rounded-xl outline-none focus:ring-2 focus:ring-teal-500"
          placeholder="Contoh: Toko Berkah"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Nomor WhatsApp *</label>
        <input
          type="tel"
          required
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '') })}
          className="w-full p-3 bg-gray-50 dark:bg-gray-700 border rounded-xl outline-none focus:ring-2 focus:ring-teal-500"
          placeholder="628123456789"
        />
        <p className="text-xs text-gray-400 mt-1">Format: 628xxxxxxxxxx (tanpa +)</p>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Email</label>
        <input
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full p-3 bg-gray-50 dark:bg-gray-700 border rounded-xl outline-none focus:ring-2 focus:ring-teal-500"
          placeholder="email@example.com"
        />
      </div>

      <div className="flex gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition"
        >
          Batal
        </button>
        <button
          type="submit"
          disabled={loading}
          className="flex-1 py-3 bg-teal-600 text-white rounded-xl font-bold hover:bg-teal-700 disabled:bg-gray-400 transition"
        >
          {loading ? <SmallLoadingSpinner /> : initialData ? 'Update' : 'Tambah'}
        </button>
      </div>
    </form>
  );
};
