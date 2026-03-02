import { useState } from 'react';
import { Award, Plus, Printer } from 'lucide-react';
import { Campaign, Mitra } from '../../types';
import { Modal } from '../ui/Modal';
import { CampaignForm } from './CampaignForm';

interface CampaignPageProps {
  campaigns: Campaign[];
  mitras: Mitra[];
  onAdd: (data: { title: string; description: string; target_points: number; prize: string; end_date: string }) => Promise<void>;
  onPrintWinners: (campaignId: string) => void;
}

export const CampaignPage = ({ campaigns, mitras, onAdd, onPrintWinners }: CampaignPageProps) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const getWinners = (campaign: Campaign): Mitra[] => {
    return mitras.filter((m) => m.points >= campaign.target_points);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-20">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold">Kampanye Aktif & Pemenang</h2>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="w-full sm:w-auto px-5 py-2 bg-teal-600 text-white rounded-xl flex items-center justify-center gap-2 font-medium hover:bg-teal-700 transition"
        >
          <Plus size={18} /> Buat Kampanye
        </button>
      </div>

      {campaigns.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-20 text-center">
          <p className="text-gray-400 italic">Belum ada kampanye. Buat kampanye baru untuk memulai!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {campaigns.map((c) => {
            const winners = getWinners(c);
            return (
              <div
                key={c.id}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border-t-4 border-teal-600 overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-1">{c.title}</h3>
                      <p className="text-sm text-gray-500">
                        Target: {c.target_points.toLocaleString()} Poin
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        Berakhir: {new Date(c.end_date).toLocaleDateString('id-ID')}
                      </p>
                    </div>
                    <div className="bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-xs font-bold uppercase whitespace-nowrap">
                      {c.prize}
                    </div>
                  </div>

                  {c.description && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 italic">
                      {c.description}
                    </p>
                  )}

                  <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800/50 p-4 rounded-xl mb-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Award className="text-yellow-600" size={18} />
                      <h4 className="font-bold text-sm">
                        Daftar Pemenang Saat Ini ({winners.length})
                      </h4>
                    </div>
                    <ul className="space-y-2 max-h-60 overflow-y-auto">
                      {winners.length === 0 ? (
                        <li className="text-xs italic text-gray-400">
                          Belum ada pemenang yang mencapai target.
                        </li>
                      ) : (
                        winners.map((w) => (
                          <li
                            key={w.id}
                            className="text-sm flex justify-between bg-white dark:bg-gray-700 p-2 rounded-lg border"
                          >
                            <span className="font-bold">{w.name}</span>
                            <span className="text-teal-600 font-bold">
                              {w.points.toLocaleString()} Pts
                            </span>
                          </li>
                        ))
                      )}
                    </ul>
                  </div>

                  <div className="flex gap-2">
                    <button
                      disabled={winners.length === 0}
                      onClick={() => onPrintWinners(c.id)}
                      className="flex-1 py-2 bg-gray-800 text-white rounded-lg flex items-center justify-center gap-2 font-medium disabled:opacity-30 disabled:cursor-not-allowed hover:bg-black transition"
                    >
                      <Printer size={16} /> Cetak Detail Pemenang
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Buat Kampanye Baru"
      >
        <CampaignForm
          onSubmit={async (data) => {
            await onAdd(data);
            setIsAddModalOpen(false);
          }}
          onCancel={() => setIsAddModalOpen(false)}
        />
      </Modal>
    </div>
  );
};
