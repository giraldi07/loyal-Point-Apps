import { useState, useEffect } from 'react';
import { useAuth } from './contexts/AuthContext';
import { LoginPage } from './components/auth/LoginPage';
import { LoadingSpinner } from './components/ui/LoadingSpinner';
import { Toast } from './components/ui/Toast';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { DashboardPage } from './components/dashboard/DashboardPage';
import { MitraListPage } from './components/mitra/MitraListPage';
import { MitraDetailPage } from './components/mitra/MitraDetailPage';
import { TransactionPage } from './components/transaction/TransactionPage';
import { CampaignPage } from './components/campaign/CampaignPage';
import { ReportsPage } from './components/reports/ReportsPage';
import { SettingsPage } from './components/settings/SettingsPage';
import { mitraService } from './lib/services/mitraService';
import { transactionService } from './lib/services/transactionService';
import { campaignService } from './lib/services/campaignService';
import { Mitra, Transaction, Campaign, ToastMessage } from './types';

function App() {
  const { user, loading: authLoading, signOut } = useAuth();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isSidebarMobileOpen, setIsSidebarMobileOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [selectedMitra, setSelectedMitra] = useState<Mitra | null>(null);

  const [mitras, setMitras] = useState<Mitra[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [dataLoading, setDataLoading] = useState(true);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    if (user) {
      loadData();
    }
  }, [user]);

  const loadData = async () => {
    if (!user) return;

    try {
      setDataLoading(true);
      const [mitrasData, transactionsData, campaignsData] = await Promise.all([
        mitraService.getAll(user.id),
        transactionService.getAll(user.id),
        campaignService.getAll(user.id),
      ]);

      setMitras(mitrasData);
      setTransactions(transactionsData);
      setCampaigns(campaignsData);
    } catch (error) {
      console.error('Error loading data:', error);
      showToast('Gagal memuat data', 'error');
    } finally {
      setDataLoading(false);
    }
  };

  const handleAddMitra = async (formData: { name: string; phone: string; email: string }) => {
    if (!user) return;
    try {
      const newMitra = await mitraService.create(user.id, formData);
      setMitras([...mitras, newMitra]);
      showToast('Mitra berhasil ditambahkan!');
    } catch (error) {
      console.error('Error adding mitra:', error);
      showToast('Gagal menambahkan mitra', 'error');
      throw error;
    }
  };

  const handleEditMitra = async (
    id: string,
    formData: { name: string; phone: string; email: string }
  ) => {
    try {
      const updatedMitra = await mitraService.update(id, formData);
      setMitras(mitras.map((m) => (m.id === id ? updatedMitra : m)));
      if (selectedMitra?.id === id) {
        setSelectedMitra(updatedMitra);
      }
      showToast('Data mitra berhasil diperbarui!');
    } catch (error) {
      console.error('Error updating mitra:', error);
      showToast('Gagal memperbarui data mitra', 'error');
      throw error;
    }
  };

  const handleDeleteMitra = async (id: string) => {
    try {
      await mitraService.delete(id);
      setMitras(mitras.filter((m) => m.id !== id));
      setTransactions(transactions.filter((t) => t.mitra_id !== id));
      showToast('Mitra berhasil dihapus!');
    } catch (error) {
      console.error('Error deleting mitra:', error);
      showToast('Gagal menghapus mitra', 'error');
      throw error;
    }
  };

  const handleAddTransaction = async (formData: {
    mitra_id: string;
    amount: string;
    items: string;
  }) => {
    if (!user) return;
    try {
      const newTransaction = await transactionService.create(user.id, formData);
      setTransactions([newTransaction, ...transactions]);

      const updatedMitras = await mitraService.getAll(user.id);
      setMitras(updatedMitras);

      const mitra = mitras.find((m) => m.id === formData.mitra_id);
      showToast(`Berhasil! ${newTransaction.points_earned} poin ditambahkan ke ${mitra?.name}`);
    } catch (error) {
      console.error('Error adding transaction:', error);
      showToast('Gagal menambahkan transaksi', 'error');
      throw error;
    }
  };

  const handleAddCampaign = async (formData: {
    title: string;
    description: string;
    target_points: number;
    prize: string;
    end_date: string;
  }) => {
    if (!user) return;
    try {
      const newCampaign = await campaignService.create(user.id, formData);
      setCampaigns([newCampaign, ...campaigns]);
      showToast('Kampanye berhasil dibuat!');
    } catch (error) {
      console.error('Error creating campaign:', error);
      showToast('Gagal membuat kampanye', 'error');
      throw error;
    }
  };

  const handleSaveSettings = async (_data: {
    name: string;
    business: string;
    pointRule: number;
  }) => {
    showToast('Pengaturan berhasil disimpan!');
  };

  const handleLogout = async () => {
    await signOut();
    setActiveTab('dashboard');
    setSelectedMitra(null);
  };

  const printToPDF = (title: string, contentId?: string) => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const content = contentId ? document.getElementById(contentId)?.innerHTML : '';

    printWindow.document.write(`
      <html>
        <head>
          <title>${title}</title>
          <script src="https://cdn.tailwindcss.com"></script>
          <style>
            @media print {
              body { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
            }
          </style>
        </head>
        <body class="p-10 font-sans">
          <div class="border-b-4 border-teal-600 pb-4 mb-8 flex justify-between items-end">
            <div>
              <h1 class="text-3xl font-bold text-teal-800">SINTEA LOYALTY REPORT</h1>
              <p class="text-gray-500 italic">${new Date().toLocaleString('id-ID')}</p>
            </div>
            <div class="text-right">
              <p class="font-bold">Official Document</p>
              <p>Purwakarta, Indonesia</p>
            </div>
          </div>
          <h2 class="text-2xl font-bold mb-6 uppercase text-center">${title}</h2>
          ${content}
          <div class="mt-20 flex justify-between">
            <div class="text-center">
              <div class="h-20"></div>
              <p class="border-t border-black pt-2 px-10">Penerima/Mitra</p>
            </div>
            <div class="text-center">
              <div class="h-20"></div>
              <p class="border-t border-black pt-2 px-10 font-bold">Admin SinTea</p>
            </div>
          </div>
        </body>
      </html>
    `);
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 500);
  };

  if (authLoading) {
    return <LoadingSpinner />;
  }

  if (!user) {
    return <LoginPage />;
  }

  if (dataLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className={`${isDarkMode ? 'dark' : ''} min-h-screen font-sans transition-colors duration-300`}>
      <div className="flex h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100">
        <Sidebar
          activeTab={activeTab}
          setActiveTab={(tab) => {
            setActiveTab(tab);
            setSelectedMitra(null);
          }}
          isCollapsed={isSidebarCollapsed}
          setIsCollapsed={setIsSidebarCollapsed}
          isMobileOpen={isSidebarMobileOpen}
          setIsMobileOpen={setIsSidebarMobileOpen}
          onLogout={handleLogout}
        />

        <div className="flex-1 flex flex-col h-screen overflow-hidden">
          <Header
            activeTab={selectedMitra ? 'Detail Mitra' : activeTab}
            user={user}
            isDarkMode={isDarkMode}
            setIsDarkMode={setIsDarkMode}
            onMenuClick={() => setIsSidebarMobileOpen(true)}
          />

          <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-gray-50 dark:bg-gray-900 transition-colors">
            {toast && <Toast toast={toast} />}

            {selectedMitra ? (
              <MitraDetailPage
                mitra={selectedMitra}
                transactions={transactions}
                onBack={() => setSelectedMitra(null)}
                onPrint={() => printToPDF(`Histori Mitra: ${selectedMitra.name}`, `mitra-report`)}
              />
            ) : (
              <>
                {activeTab === 'dashboard' && (
                  <DashboardPage mitras={mitras} transactions={transactions} campaigns={campaigns} />
                )}
                {activeTab === 'transaction' && (
                  <TransactionPage mitras={mitras} onSubmit={handleAddTransaction} />
                )}
                {activeTab === 'mitra' && (
                  <MitraListPage
                    mitras={mitras}
                    onAdd={handleAddMitra}
                    onEdit={handleEditMitra}
                    onDelete={handleDeleteMitra}
                    onViewDetail={setSelectedMitra}
                  />
                )}
                {activeTab === 'campaign' && (
                  <CampaignPage
                    campaigns={campaigns}
                    mitras={mitras}
                    onAdd={handleAddCampaign}
                    onPrintWinners={(id) => printToPDF(`Pemenang Kampanye`, `winner-list-${id}`)}
                  />
                )}
                {activeTab === 'reports' && (
                  <ReportsPage
                    transactions={transactions}
                    mitras={mitras}
                    onPrint={() => printToPDF('Laporan Performa SinTea', 'master-report')}
                  />
                )}
                {activeTab === 'settings' && (
                  <SettingsPage user={user} onSave={handleSaveSettings} />
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
