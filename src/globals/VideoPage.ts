import type { GlobalConfig } from 'payload'

const labelArray = (name: string, label: string, description?: string) => ({
  name,
  label,
  type: 'array' as const,
  admin: description ? { description } : undefined,
  fields: [{ name: 'label', label: 'Teks', type: 'text' as const, required: true }],
})

export const VideoPage: GlobalConfig = {
  slug: 'video-page',
  label: 'Halaman Jasa Video',
  access: { read: () => true },
  admin: { group: 'Konten Website', description: 'Teks pendukung di halaman /jasa-video. Paketnya diatur di koleksi "Paket Jasa Video".' },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Isi paket',
          fields: [
            labelArray('included', 'Termasuk di semua paket'),
            labelArray('excluded', 'Tidak termasuk'),
          ],
        },
        {
          label: 'Keterangan kategori',
          description: 'Kalimat pendek di bawah judul tiap kategori paket.',
          fields: [
            { name: 'satuanNote', label: 'Harga Satuan', type: 'textarea' },
            { name: 'bundleNote', label: 'Paket Bundle', type: 'textarea' },
            { name: 'bulananNote', label: 'Paket Bulanan', type: 'textarea' },
            { name: 'ekonomiNote', label: 'Paket Ekonomi', type: 'textarea' },
            labelArray('ekonomiPoints', 'Beda Paket Ekonomi dengan paket reguler'),
          ],
        },
        {
          label: 'Ketentuan & biaya tambahan',
          fields: [
            labelArray('terms', 'Ketentuan paket'),
            {
              name: 'addons',
              label: 'Biaya tambahan',
              type: 'array',
              labels: { singular: 'Biaya tambahan', plural: 'Biaya tambahan' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'name', label: 'Tambahan', type: 'text', required: true },
                    { name: 'price', label: 'Harga', type: 'text', required: true },
                  ],
                },
                { name: 'note', label: 'Catatan', type: 'text' },
              ],
            },
          ],
        },
      ],
    },
  ],
}
