import { useState } from 'react';
import { User as UserIcon, Settings as SettingsIcon } from 'lucide-react';
import { User } from '../../types';
import { SmallLoadingSpinner } from '../ui/LoadingSpinner';

interface SettingsPageProps {
  user: User;
  onSave: (data: { name: string; business: string; pointRule: number }) => Promise<void>;
}

export const SettingsPage = ({ user, onSave }: SettingsPageProps) => {
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState({
    name: user.name || '',
    business: 'SinTea Official',
    pointRule: 50000,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSave(profile);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl animate-fadeIn space-y-8">
      <div className="bg-white dark:bg-gray-800 p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <UserIcon className="text-teal-600" /> Profil Admin & Bisnis
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Nama Owner</label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="w-full p-2.5 bg-gray-50 dark:bg-gray-700 border rounded-xl outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                value={user.email}
                disabled
                className="w-full p-2.5 bg-gray-100 dark:bg-gray-800 border rounded-xl outline-none cursor-not-allowed"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Nama Brand/Bisnis</label>
            <input
              type="text"
              value={profile.business}
              onChange={(e) => setProfile({ ...profile, business: e.target.value })}
              className="w-full p-2.5 bg-gray-50 dark:bg-gray-700 border rounded-xl outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div className="pt-8 border-t mt-8">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <SettingsIcon className="text-teal-600" /> Aturan Poin
            </h3>
            <div>
              <label className="block text-sm font-medium mb-1">
                Nilai Belanja Per 10 Poin (Rp)
              </label>
              <input
                type="number"
                value={profile.pointRule}
                onChange={(e) =>
                  setProfile({ ...profile, pointRule: parseInt(e.target.value) || 50000 })
                }
                min="1000"
                step="1000"
                className="w-full p-2.5 bg-teal-50 dark:bg-teal-900/30 border border-teal-200 dark:border-teal-800 rounded-xl outline-none focus:ring-2 focus:ring-teal-500 font-bold"
              />
              <p className="text-xs text-gray-400 mt-2">
                Default: Setiap kelipatan Rp 50.000, mitra mendapatkan 10 Poin Loyalitas.
              </p>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-teal-600 text-white font-bold rounded-xl shadow-md hover:bg-teal-700 disabled:bg-gray-400 transition transform active:scale-95"
          >
            {loading ? <SmallLoadingSpinner /> : 'Simpan Konfigurasi'}
          </button>
        </form>
      </div>
    </div>
  );
};
