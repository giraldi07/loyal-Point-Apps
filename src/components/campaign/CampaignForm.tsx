import { useState } from 'react';
import { SmallLoadingSpinner } from '../ui/LoadingSpinner';

interface CampaignFormProps {
  onSubmit: (data: {
    title: string;
    description: string;
    target_points: number;
    prize: string;
    end_date: string;
  }) => Promise<void>;
  onCancel: () => void;
}

export const CampaignForm = ({ onSubmit, onCancel }: CampaignFormProps) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    target_points: 2000,
    prize: '',
    end_date: '',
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
        <label className="block text-sm font-medium mb-1">Judul Kampanye *</label>
        <input
          type="text"
          required
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="w-full p-3 bg-gray-50 dark:bg-gray-700 border rounded-xl outline-none focus:ring-2 focus:ring-teal-500"
          placeholder="Contoh: Kejar Kulkas Q2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Deskripsi</label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="w-full p-3 bg-gray-50 dark:bg-gray-700 border rounded-xl outline-none focus:ring-2 focus:ring-teal-500"
          placeholder="Deskripsi kampanye (opsional)"
          rows={2}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Target Poin *</label>
          <input
            type="number"
            required
            min="100"
            value={formData.target_points}
            onChange={(e) =>
              setFormData({ ...formData, target_points: parseInt(e.target.value) || 0 })
            }
            className="w-full p-3 bg-gray-50 dark:bg-gray-700 border rounded-xl outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Tanggal Berakhir *</label>
          <input
            type="date"
            required
            value={formData.end_date}
            onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
            min={new Date().toISOString().split('T')[0]}
            className="w-full p-3 bg-gray-50 dark:bg-gray-700 border rounded-xl outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Hadiah *</label>
        <input
          type="text"
          required
          value={formData.prize}
          onChange={(e) => setFormData({ ...formData, prize: e.target.value })}
          className="w-full p-3 bg-gray-50 dark:bg-gray-700 border rounded-xl outline-none focus:ring-2 focus:ring-teal-500"
          placeholder="Contoh: Kulkas Showcase"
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
          {loading ? <SmallLoadingSpinner /> : 'Buat Kampanye'}
        </button>
      </div>
    </form>
  );
};
