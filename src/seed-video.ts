// Konten awal jasa video, dipakai oleh seed (DB kosong) dan migration video_packages (DB yang sudah berisi).
// Sumber: "Daftar Harga Video Motion AI + Ekonomi.pdf" (30 November 2026), bagian 2–6.

import type { VideoPackageCategory } from './fields/videoPackages'

const l = (items: string[]) => items.map((label) => ({ label }))

export const VIDEO_SERVICE = {
  icon: 'video' as const,
  title: 'Jasa Pembuatan Video',
  text: 'Video motion AI untuk Shorts, Reels, TikTok, dan YouTube: ide, naskah, voice over, animasi, sampai file siap upload. Harga jelas di depan.',
  tags: l(['Shorts & Reels', 'YouTube', 'Explainer UMKM']),
  link: '/jasa-video',
}

type Pkg = {
  category: VideoPackageCategory
  name: string
  price: string
  originalPrice?: string
  promoLabel?: string
  priceNote?: string
  text: string
  features: { label: string }[]
  highlight?: boolean
  cta: string
  waText: string
}

const wa = (name: string) => `Halo Signal Digital, saya tertarik dengan ${name} jasa pembuatan video. Boleh info lebih lanjut?`

export const VIDEO_PACKAGES: Pkg[] = [
  // ---- Harga satuan ----
  {
    category: 'satuan',
    name: 'Coba 1 Video',
    price: 'Rp5–14 rb',
    originalPrice: 'Rp20–50 rb',
    promoLabel: 'Promo Kenalan',
    priceNote: 'sekali per klien',
    text: 'Buktikan dulu kualitasnya sebelum pesan lebih banyak.',
    features: l(['1 Short gaya template seri', 'Hanya sekali per klien']),
    cta: 'Coba 1 Video',
    waText: wa('paket Coba 1 Video'),
  },
  {
    category: 'satuan',
    name: 'Short Motion AI (Template Seri)',
    price: 'Rp40–95 rb',
    originalPrice: 'Rp150–350 rb',
    promoLabel: 'Promo Kenalan',
    priceNote: 'per video',
    text: 'Short dengan gaya yang sudah ada: peta, kartun chibi, explainer, cek klaim, dll.',
    features: l(['Durasi 30–60 detik', 'Gaya visual template seri']),
    cta: 'Pesan Short',
    waText: wa('Short Motion AI gaya template seri'),
  },
  {
    category: 'satuan',
    name: 'Short Motion AI Custom',
    price: 'Rp110–270 rb',
    originalPrice: 'Rp400 rb – 1 jt',
    promoLabel: 'Promo Kenalan',
    priceNote: 'per video',
    text: 'Gaya visual, tokoh, atau format baru yang dibuat khusus untuk Anda.',
    features: l(['Gaya visual / tokoh baru', 'Format khusus sesuai brand']),
    cta: 'Pesan Short Custom',
    waText: wa('Short Motion AI Custom'),
  },
  {
    category: 'satuan',
    name: 'Explainer Brand / UMKM',
    price: 'Rp270–810 rb',
    originalPrice: 'Rp1–3 jt',
    promoLabel: 'Promo Kenalan',
    priceNote: 'per video',
    text: 'Video iklan atau penjelasan produk untuk brand dan UMKM.',
    features: l(['Durasi 60–90 detik', 'Untuk iklan atau penjelasan produk']),
    cta: 'Pesan Explainer',
    waText: wa('Explainer motion AI brand / UMKM'),
  },
  {
    category: 'satuan',
    name: 'Video Panjang YouTube',
    price: 'Rp215–675 rb',
    originalPrice: 'Rp800 rb – 2,5 jt',
    promoLabel: 'Promo Kenalan',
    priceNote: 'per video',
    text: 'Video panjang 6–12 menit untuk channel YouTube.',
    features: l(['Durasi 6–12 menit, format 16:9', 'Dibagi per bab', 'Caption .srt', 'Thumbnail']),
    cta: 'Pesan Video Panjang',
    waText: wa('Video Panjang motion AI (YouTube)'),
  },

  // ---- Bundle (sekali beli) ----
  {
    category: 'bundle',
    name: 'Starter',
    price: 'Rp270.000',
    originalPrice: 'Rp1.000.000',
    promoLabel: 'Promo Kenalan',
    priceNote: 'Rp54 rb/video',
    text: 'Coba isi channel baru atau tes satu niche.',
    features: l(['5 Short', 'Gaya template seri', '1 revisi per video', 'Kuota dipakai dalam 60 hari']),
    cta: 'Pilih Starter',
    waText: wa('Bundle Starter (5 Short)'),
  },
  {
    category: 'bundle',
    name: 'Growth',
    price: 'Rp475.000',
    originalPrice: 'Rp1.750.000',
    promoLabel: 'Promo Kenalan',
    priceNote: 'Rp47,5 rb/video',
    text: 'Stok konten untuk 2–3 minggu.',
    features: l(['10 Short', 'Gaya template seri', '1 revisi per video', 'Kuota dipakai dalam 60 hari']),
    highlight: true,
    cta: 'Pilih Growth',
    waText: wa('Bundle Growth (10 Short)'),
  },
  {
    category: 'bundle',
    name: 'Pro',
    price: 'Rp810.000',
    originalPrice: 'Rp3.000.000',
    promoLabel: 'Promo Kenalan',
    priceNote: 'Rp40,5 rb/video',
    text: 'Stok konten untuk sebulan penuh.',
    features: l(['20 Short', 'Gaya template seri', '1 revisi per video', 'Kuota dipakai dalam 60 hari']),
    cta: 'Pilih Pro',
    waText: wa('Bundle Pro (20 Short)'),
  },
  {
    category: 'bundle',
    name: 'Combo Channel',
    price: 'Rp785.000',
    originalPrice: 'Rp2.900.000',
    promoLabel: 'Promo Kenalan',
    text: 'Untuk channel YouTube yang butuh Shorts sekaligus video panjang.',
    features: l(['10 Short', '1 video panjang 6–12 menit', '1 revisi per video', 'Kuota dipakai dalam 60 hari']),
    cta: 'Pilih Combo Channel',
    waText: wa('Bundle Combo Channel'),
  },
  {
    category: 'bundle',
    name: 'Brand Kit',
    price: 'Rp675.000',
    originalPrice: 'Rp2.500.000',
    promoLabel: 'Promo Kenalan',
    text: 'Untuk UMKM atau brand: satu video utama dipecah jadi konten promosi.',
    features: l(['1 explainer 60–90 detik', '5 Short turunan', '1 revisi per video', 'Kuota dipakai dalam 60 hari']),
    cta: 'Pilih Brand Kit',
    waText: wa('Bundle Brand Kit'),
  },

  // ---- Bulanan (langganan) ----
  {
    category: 'bulanan',
    name: 'Basic',
    price: 'Rp515.000',
    originalPrice: 'Rp1.900.000',
    promoLabel: 'Promo Kenalan',
    priceNote: 'per bulan · ±Rp43 rb/video',
    text: 'Untuk channel yang baru mulai: jadwal upload santai tapi konsisten.',
    features: l(['12 Short per bulan', '3 video per minggu']),
    cta: 'Langganan Basic',
    waText: wa('paket bulanan Basic (12 Short)'),
  },
  {
    category: 'bulanan',
    name: 'Rutin',
    price: 'Rp755.000',
    originalPrice: 'Rp2.800.000',
    promoLabel: 'Promo Kenalan',
    priceNote: 'per bulan · ±Rp38 rb/video',
    text: 'Upload hampir tiap hari kerja.',
    features: l(['20 Short per bulan', '5 video per minggu']),
    highlight: true,
    cta: 'Langganan Rutin',
    waText: wa('paket bulanan Rutin (20 Short)'),
  },
  {
    category: 'bulanan',
    name: 'Harian',
    price: 'Rp1.050.000',
    originalPrice: 'Rp3.900.000',
    promoLabel: 'Promo Kenalan',
    priceNote: 'per bulan · Rp35 rb/video',
    text: 'Untuk channel yang mengejar pertumbuhan cepat.',
    features: l(['30 Short per bulan', '1 video per hari']),
    cta: 'Langganan Harian',
    waText: wa('paket bulanan Harian (30 Short)'),
  },
  {
    category: 'bulanan',
    name: 'Long Form',
    price: 'Rp1.300.000',
    originalPrice: 'Rp4.800.000',
    promoLabel: 'Promo Kenalan',
    priceNote: 'per bulan · Rp325 rb/video',
    text: 'Untuk channel YouTube long-form (monetisasi iklan).',
    features: l(['4 video panjang 6–12 menit', '1 video per minggu']),
    cta: 'Langganan Long Form',
    waText: wa('paket bulanan Long Form'),
  },
  {
    category: 'bulanan',
    name: 'Full Channel',
    price: 'Rp1.590.000',
    originalPrice: 'Rp5.900.000',
    promoLabel: 'Promo Kenalan',
    priceNote: 'per bulan',
    text: 'Shorts menarik penonton, video panjang menghasilkan jam tayang.',
    features: l(['4 video panjang 6–12 menit', '12 Short']),
    cta: 'Langganan Full Channel',
    waText: wa('paket bulanan Full Channel'),
  },

  // ---- Ekonomi ----
  {
    category: 'ekonomi',
    name: 'Ekonomi Satuan',
    price: 'Rp20.000',
    originalPrice: 'Rp75.000',
    promoLabel: 'Promo Kenalan',
    priceNote: 'per video',
    text: 'Untuk tes cepat atau kebutuhan sesekali.',
    features: l(['1 Short']),
    cta: 'Pesan Ekonomi Satuan',
    waText: wa('Paket Ekonomi Satuan'),
  },
  {
    category: 'ekonomi',
    name: 'Ekonomi Bundle',
    price: 'Rp160.000',
    originalPrice: 'Rp600.000',
    promoLabel: 'Promo Kenalan',
    priceNote: 'Rp16 rb/video',
    text: 'Kuota dipakai dalam 60 hari.',
    features: l(['10 Short']),
    cta: 'Pesan Ekonomi Bundle',
    waText: wa('Paket Ekonomi Bundle (10 Short)'),
  },
  {
    category: 'ekonomi',
    name: 'Ekonomi Bulanan',
    price: 'Rp405.000',
    originalPrice: 'Rp1.500.000',
    promoLabel: 'Promo Kenalan',
    priceNote: 'per bulan · Rp13,5 rb/video',
    text: 'Untuk channel yang mengejar jumlah upload.',
    features: l(['30 Short per bulan', '1 video per hari']),
    cta: 'Pesan Ekonomi Bulanan',
    waText: wa('Paket Ekonomi Bulanan (30 Short)'),
  },
]

export const VIDEO_PAGE = {
  included: l([
    'Ide & riset topik',
    'Naskah dengan hook',
    'Voice over AI',
    'Animasi motion dibuat dengan AI dan kode',
    'Musik latar & efek suara',
    'Caption / subtitle otomatis',
    'File MP4 siap upload',
  ]),
  excluded: l(['Edit footage atau bahan video dari klien', 'Syuting / talent di depan kamera', 'Pengisi suara manusia', 'Upload & kelola akun']),
  satuanNote: 'Pesan per video, cocok untuk mencoba atau kebutuhan sesekali.',
  bundleNote: 'Beli sekali, kuota video dipakai dalam 60 hari. Gaya template seri, 1 revisi per video. Harga normal Short template dihitung ±Rp250 rb per video.',
  bulananNote: 'Video dikirim terjadwal tiap minggu. Topik bisa dari kami (riset ide termasuk) atau dari Anda. Bayar 3 bulan di muka: diskon tambahan 10%.',
  ekonomiNote: 'Butuh banyak video dengan harga murah? Video tetap jadi dan layak upload, dibuat dengan proses paling ringkas.',
  ekonomiPoints: l([
    'Durasi 20–45 detik',
    'Satu template visual standar, tanpa tokoh atau adegan custom',
    'Topik atau teks dari klien, tanpa riset mendalam',
    'Suara AI, musik, dan efek default',
    'Tanpa revisi (hanya perbaikan salah ketik)',
    'Pengerjaan 3–5 hari, ikut antrean setelah paket reguler',
  ]),
  terms: l([
    'Gaya custom (tokoh/visual baru): +30% dari harga paket',
    'Bahasa asing: +30–60%',
    'Kuota bulanan tidak bisa diakumulasi ke bulan berikutnya',
    'Revisi di luar jatah 1 revisi per video dikenai biaya revisi',
  ]),
  addons: [
    { name: 'Hak pakai untuk iklan berbayar', price: '+30–50%', note: 'Kalau video dipakai sebagai iklan (Meta Ads, TikTok Ads, dll.).' },
    { name: 'Pengerjaan kilat (24 jam)', price: '+25–50%', note: 'Tergantung antrean produksi.' },
    { name: 'Revisi di luar jatah', price: 'Rp25–75 rb per revisi', note: 'Revisi = ubah naskah, teks, warna, atau urutan adegan, lalu render ulang.' },
    { name: 'Bahasa asing (Inggris / Portugis)', price: '+30–60%', note: 'Riset, naskah, dan voice over AI terpisah.' },
  ],
}

/** Data siap simpan: urutan per kategori, langsung tampil (harga sudah disetujui sebagai patokan). */
export const VIDEO_PACKAGE_SEED = VIDEO_PACKAGES.map((p, i) => ({ ...p, highlight: p.highlight ?? false, order: i, published: true }))
