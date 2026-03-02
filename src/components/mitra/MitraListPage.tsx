import { useState } from 'react';
import { Search, Plus, FileText, Trash2, Edit2 } from 'lucide-react';
import { Mitra } from '../../types';
import { Modal } from '../ui/Modal';
import { MitraForm } from './MitraForm';

interface MitraListPageProps {
  mitras: Mitra[];
  onAdd: (formData: { name: string; phone: string; email: string }) => Promise<void>;
  onEdit: (id: string, formData: { name: string; phone: string; email: string }) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onViewDetail: (mitra: Mitra) => void;
}

export const MitraListPage = ({ mitras, onAdd, onEdit, onDelete, onViewDetail }: MitraListPageProps) => {
  const [search, setSearch] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedMitra, setSelectedMitra] = useState<Mitra | null>(null);

  const filtered = mitras.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.phone.includes(search) ||
      m.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleEdit = (mitra: Mitra) => {
    setSelectedMitra(mitra);
    setIsEditModalOpen(true);
  };

  const handleDelete = async (id: string, name: string) => {
    if (window.confirm(`Yakin ingin menghapus mitra ${name}?`)) {
      await onDelete(id);
    }
  };

  return (
    <div className="space-y-4 animate-fadeIn">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Cari nama mitra..."
            className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-700 rounded-xl outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="w-full sm:w-auto px-5 py-2 bg-teal-600 text-white rounded-xl flex items-center justify-center gap-2 font-medium hover:bg-teal-700 transition"
        >
          <Plus size={18} /> Tambah Mitra
        </button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden border border-gray-100 dark:border-gray-700">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 dark:bg-gray-700/50 text-xs uppercase text-gray-500">
              <tr>
                <th className="p-4">Nama Mitra</th>
                <th className="p-4">No. WhatsApp</th>
                <th className="p-4 text-right">Poin</th>
                <th className="p-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-10 text-center text-gray-400 italic">
                    {search ? 'Tidak ada mitra yang cocok' : 'Belum ada mitra terdaftar'}
                  </td>
                </tr>
              ) : (
                filtered.map((m) => (
                  <tr
                    key={m.id}
                    className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition"
                  >
                    <td className="p-4">
                      <button
                        onClick={() => onViewDetail(m)}
                        className="font-bold text-teal-600 hover:underline text-left"
                      >
                        {m.name}
                      </button>
                      <p className="text-xs text-gray-400">
                        Bergabung: {new Date(m.join_date).toLocaleDateString('id-ID')}
                      </p>
                    </td>
                    <td className="p-4 text-sm">+{m.phone}</td>
                    <td className="p-4 text-right font-bold text-lg">{m.points.toLocaleString()}</td>
                    <td className="p-4">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => onViewDetail(m)}
                          className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition"
                          title="Lihat Detail"
                        >
                          <FileText size={18} />
                        </button>
                        <button
                          onClick={() => handleEdit(m)}
                          className="p-2 bg-yellow-50 text-yellow-600 rounded-lg hover:bg-yellow-100 transition"
                          title="Edit"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(m.id, m.name)}
                          className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition"
                          title="Hapus"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Tambah Mitra Baru">
        <MitraForm
          onSubmit={async (data) => {
            await onAdd(data);
            setIsAddModalOpen(false);
          }}
          onCancel={() => setIsAddModalOpen(false)}
        />
      </Modal>

      <Modal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedMitra(null);
        }}
        title="Edit Data Mitra"
      >
        {selectedMitra && (
          <MitraForm
            initialData={selectedMitra}
            onSubmit={async (data) => {
              await onEdit(selectedMitra.id, data);
              setIsEditModalOpen(false);
              setSelectedMitra(null);
            }}
            onCancel={() => {
              setIsEditModalOpen(false);
              setSelectedMitra(null);
            }}
          />
        )}
      </Modal>
    </div>
  );
};
