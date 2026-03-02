# SinTea Loyalty Pro

Sistem Manajemen Loyalty dan Reward untuk Mitra SinTea - Aplikasi profesional untuk mengelola poin loyalitas, transaksi, dan kampanye reward mitra bisnis.

## Fitur Utama

### 1. Dashboard
- Statistik real-time (Total Penjualan, Jumlah Mitra, Poin Beredar, Kampanye Aktif)
- Transaksi terbaru
- Top 3 Mitra Loyal dengan visualisasi progress

### 2. Manajemen Mitra
- Tambah, edit, dan hapus data mitra
- Pencarian mitra
- Detail profil lengkap setiap mitra
- Tracking tier loyalitas (Bronze, Silver, Gold, Platinum)
- Histori transaksi per mitra

### 3. Sistem Transaksi
- Input pembelanjaan dengan kalkulasi poin otomatis
- Konversi: Rp 50.000 = 10 Poin
- Update poin dan tier secara otomatis
- Rincian barang per transaksi

### 4. Kampanye Reward
- Buat kampanye dengan target poin
- Tracking pemenang otomatis
- Export daftar pemenang ke PDF
- Status kampanye (Active/Completed/Cancelled)

### 5. Laporan & Statistik
- Total pendapatan dan volume transaksi
- Rata-rata nilai per transaksi
- Filter periode laporan
- Export laporan ke PDF

### 6. Pengaturan
- Konfigurasi profil admin
- Atur aturan konversi poin
- Dark mode support

## Teknologi

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth (Email/Password)
- **Icons**: Lucide React

## Struktur Database

### Tabel `mitras`
- Menyimpan data mitra/partner
- Tracking poin dan total belanja
- Sistem tier otomatis

### Tabel `transactions`
- Histori semua transaksi
- Link ke mitra terkait
- Kalkulasi poin otomatis

### Tabel `campaigns`
- Data kampanye reward
- Target poin dan hadiah
- Status dan periode kampanye

### Tabel `campaign_winners`
- Tracking pemenang kampanye
- Status klaim hadiah

## Instalasi

1. Clone repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Setup environment variables (`.env`):
   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. Run development server:
   ```bash
   npm run dev
   ```

5. Build for production:
   ```bash
   npm run build
   ```

## Cara Penggunaan

### Registrasi & Login
1. Buka aplikasi
2. Klik "Belum punya akun? Daftar"
3. Isi email, password, dan nama lengkap
4. Verifikasi email (jika diaktifkan)
5. Login dengan kredensial yang dibuat

### Menambah Mitra
1. Navigasi ke menu "Daftar Mitra"
2. Klik "Tambah Mitra"
3. Isi nama, nomor WhatsApp, dan email
4. Simpan

### Input Transaksi
1. Navigasi ke menu "Transaksi"
2. Pilih mitra dari dropdown
3. Masukkan nominal belanja
4. Opsional: Tambahkan rincian barang
5. Sistem akan otomatis menghitung poin
6. Klik "Simpan & Update Poin"

### Membuat Kampanye
1. Navigasi ke menu "Kampanye"
2. Klik "Buat Kampanye"
3. Isi judul, target poin, hadiah, dan tanggal berakhir
4. Sistem akan otomatis tracking pemenang

### Export Laporan
- Setiap halaman memiliki tombol "Cetak" atau "Unduh PDF"
- Laporan akan dibuka di tab baru dan siap print

## Fitur Responsif

Aplikasi dirancang mobile-first dengan:
- Layout adaptif untuk desktop, tablet, dan mobile
- Mobile sidebar dengan overlay
- Touch-friendly buttons dan inputs
- Optimized table dengan horizontal scroll
- Responsive grid system

## Security Features

- Row Level Security (RLS) di Supabase
- Authenticated user access only
- Secure password handling
- Session management
- CRUD authorization per user

## Dark Mode

Aplikasi mendukung dark mode dengan toggle di header. Preferensi disimpan di browser.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Proprietary - SinTea Official

## Support

Untuk bantuan dan support, hubungi developer.
