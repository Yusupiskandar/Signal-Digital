// Kategori paket jasa video, dalam urutan tampil di halaman /jasa-video.
// Paket Ekonomi sengaja terakhir supaya pengunjung tidak langsung memilih yang termurah.
export const VIDEO_PACKAGE_CATEGORIES = [
  { value: 'satuan', label: 'Harga Satuan', title: 'Harga satuan' },
  { value: 'bundle', label: 'Paket Bundle', title: 'Paket bundle (sekali beli)' },
  { value: 'bulanan', label: 'Paket Bulanan', title: 'Paket bulanan (langganan)' },
  { value: 'ekonomi', label: 'Paket Ekonomi', title: 'Paket Ekonomi' },
] as const

export type VideoPackageCategory = (typeof VIDEO_PACKAGE_CATEGORIES)[number]['value']
