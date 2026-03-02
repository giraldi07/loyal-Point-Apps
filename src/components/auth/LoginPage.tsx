import { useState } from 'react';
import { ShoppingCart, User, Lock } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { SmallLoadingSpinner } from '../ui/LoadingSpinner';

export const LoginPage = () => {
  const { signIn, signUp } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (isRegister) {
        const { error } = await signUp(formData.email, formData.password, formData.name);
        if (error) {
          setError(error.message);
        } else {
          setError(null);
          alert('Registrasi berhasil! Silakan cek email Anda untuk verifikasi.');
          setIsRegister(false);
        }
      } else {
        const { error } = await signIn(formData.email, formData.password);
        if (error) {
          setError('Email atau password salah!');
        }
      }
    } catch (err) {
      setError('Terjadi kesalahan. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-500 via-teal-600 to-cyan-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-fadeIn">
        <div className="bg-teal-700 p-8 text-center text-white">
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4">
            <ShoppingCart className="text-teal-700" size={32} />
          </div>
          <h2 className="text-2xl font-bold tracking-tight">SinTea Loyalty Pro</h2>
          <p className="opacity-80 text-sm mt-1">Sistem Manajemen Reward & Mitra</p>
        </div>
        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
              {error}
            </div>
          )}

          {isRegister && (
            <div>
              <label className="block text-xs font-bold uppercase text-gray-400 mb-1">
                Nama Lengkap
              </label>
              <input
                required
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-teal-500 transition"
                placeholder="Pak Nendi"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-bold uppercase text-gray-400 mb-1">
              Email
            </label>
            <div className="relative">
              <User className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                required
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-teal-500 transition"
                placeholder="admin@sintea.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-gray-400 mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                required
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-teal-500 transition"
                placeholder="••••••••"
                minLength={6}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-teal-600 hover:bg-teal-700 disabled:bg-gray-400 text-white font-bold rounded-xl shadow-lg transition-all transform active:scale-95"
          >
            {loading ? <SmallLoadingSpinner /> : isRegister ? 'Daftar Sekarang' : 'Masuk Ke Sistem'}
          </button>

          <div className="text-center pt-2">
            <button
              type="button"
              onClick={() => {
                setIsRegister(!isRegister);
                setError(null);
              }}
              className="text-sm text-gray-500 hover:text-teal-600"
            >
              {isRegister ? 'Sudah punya akun? Login' : 'Belum punya akun? Daftar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
