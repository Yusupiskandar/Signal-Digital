import type { CollectionConfig } from 'payload'

import { iconField, orderField, publishedField } from '../fields/common'
import { VIDEO_PACKAGE_CATEGORIES } from '../fields/videoPackages'

const publicRead = { read: () => true }
const group = 'Konten Website'

export const Services: CollectionConfig = {
  slug: 'services',
  labels: { singular: 'Layanan', plural: 'Layanan' },
  access: publicRead,
  defaultSort: 'order',
  admin: { group, useAsTitle: 'title', defaultColumns: ['title', 'order', 'published'] },
  fields: [
    { name: 'title', label: 'Judul', type: 'text', required: true },
    { name: 'text', label: 'Deskripsi', type: 'textarea', required: true },
    iconField('code'),
    {
      name: 'tags',
      label: 'Tag',
      type: 'array',
      labels: { singular: 'Tag', plural: 'Tag' },
      fields: [{ name: 'label', label: 'Tag', type: 'text', required: true }],
    },
    {
      name: 'link',
      label: 'Link halaman detail (opsional)',
      type: 'text',
      admin: {
        description: 'Jika diisi, kartu layanan bisa diklik. Contoh: /jasa-video untuk halaman daftar harga jasa video.',
      },
    },
    orderField,
    publishedField,
  ],
}

export const VideoPackages: CollectionConfig = {
  slug: 'video-packages',
  labels: { singular: 'Paket Jasa Video', plural: 'Paket Jasa Video' },
  access: publicRead,
  defaultSort: 'order',
  admin: {
    group,
    useAsTitle: 'name',
    defaultColumns: ['name', 'category', 'price', 'highlight', 'order', 'published'],
    description: 'Daftar paket harga yang tampil di halaman /jasa-video, dikelompokkan per kategori.',
  },
  fields: [
    {
      name: 'category',
      label: 'Kategori',
      type: 'select',
      required: true,
      defaultValue: 'satuan',
      options: VIDEO_PACKAGE_CATEGORIES.map(({ label, value }) => ({ label, value })),
      admin: { position: 'sidebar', description: 'Paket Ekonomi selalu tampil paling akhir di halaman.' },
    },
    { name: 'name', label: 'Nama paket', type: 'text', required: true, admin: { description: 'Contoh: Starter, Growth, Pro' } },
    { name: 'price', label: 'Harga', type: 'text', required: true, admin: { description: 'Tulis apa adanya, contoh: Rp1.000.000 atau Rp150–350 rb' } },
    { name: 'priceNote', label: 'Keterangan harga', type: 'text', admin: { description: 'Contoh: per video, per bulan · Rp140 rb/video' } },
    {
      type: 'row',
      fields: [
        {
          name: 'originalPrice',
          label: 'Harga coret (opsional)',
          type: 'text',
          admin: { description: 'Harga normal sebelum promo, contoh: Rp75.000. Persen diskon dihitung otomatis.' },
        },
        { name: 'promoLabel', label: 'Label promo (opsional)', type: 'text', admin: { description: 'Contoh: Promo Kenalan' } },
      ],
    },
    { name: 'text', label: 'Deskripsi singkat / cocok untuk', type: 'textarea', required: true },
    {
      name: 'features',
      label: 'Yang didapat',
      type: 'array',
      labels: { singular: 'Poin', plural: 'Poin' },
      fields: [{ name: 'label', label: 'Poin', type: 'text', required: true }],
    },
    {
      name: 'highlight',
      label: 'Tandai sebagai "Rekomendasi"',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
    { name: 'cta', label: 'Teks tombol', type: 'text', required: true, defaultValue: 'Pesan via WhatsApp' },
    { name: 'waText', label: 'Pesan WhatsApp otomatis', type: 'textarea', required: true },
    orderField,
    publishedField,
  ],
}

export const Portfolio: CollectionConfig = {
  slug: 'portfolio',
  labels: { singular: 'Portofolio', plural: 'Portofolio' },
  access: publicRead,
  defaultSort: 'order',
  admin: { group, useAsTitle: 'title', defaultColumns: ['title', 'category', 'order', 'published'] },
  fields: [
    { name: 'title', label: 'Nama proyek', type: 'text', required: true },
    { name: 'category', label: 'Kategori', type: 'text', required: true, admin: { description: 'Contoh: Aplikasi Web, Company Profile' } },
    { name: 'text', label: 'Deskripsi singkat', type: 'textarea', required: true },
    { name: 'image', label: 'Gambar / screenshot', type: 'upload', relationTo: 'media' },
    { name: 'url', label: 'Link proyek (opsional)', type: 'text' },
    orderField,
    publishedField,
  ],
}

export const Programs: CollectionConfig = {
  slug: 'programs',
  labels: { singular: 'Program Academy', plural: 'Academy & Mentoring' },
  access: publicRead,
  defaultSort: 'order',
  admin: { group, useAsTitle: 'title', defaultColumns: ['title', 'badge', 'order', 'published'] },
  fields: [
    { name: 'title', label: 'Nama program', type: 'text', required: true },
    { name: 'badge', label: 'Label kecil', type: 'text', admin: { description: 'Contoh: Kelas Online, 1-on-1' } },
    { name: 'text', label: 'Deskripsi', type: 'textarea', required: true },
    iconField('book'),
    {
      name: 'points',
      label: 'Poin keunggulan',
      type: 'array',
      fields: [{ name: 'label', label: 'Poin', type: 'text', required: true }],
    },
    { name: 'cta', label: 'Teks tombol', type: 'text', required: true, defaultValue: 'Daftar via WhatsApp' },
    { name: 'waText', label: 'Pesan WhatsApp otomatis', type: 'textarea', required: true },
    orderField,
    publishedField,
  ],
}

export const Tools: CollectionConfig = {
  slug: 'tools',
  labels: { singular: 'Tool', plural: 'Tools' },
  access: publicRead,
  defaultSort: 'order',
  admin: { group, useAsTitle: 'title', defaultColumns: ['title', 'slug', 'status', 'order', 'published'] },
  fields: [
    { name: 'title', label: 'Nama tool', type: 'text', required: true },
    { name: 'text', label: 'Deskripsi', type: 'text', required: true },
    {
      name: 'slug',
      label: 'Halaman tool',
      type: 'select',
      required: true,
      unique: true,
      options: [
        { label: 'Generator QR Code (/tools/qr-code)', value: 'qr-code' },
        { label: 'JPG ke PDF (/tools/jpg-ke-pdf)', value: 'jpg-ke-pdf' },
        { label: 'Word ke PDF (/tools/word-ke-pdf)', value: 'word-ke-pdf' },
        { label: 'Prompt to Video (/tools/prompt-video)', value: 'prompt-video' },
      ],
      admin: { description: 'Menghubungkan kartu ini ke halaman tool yang sudah dibuat di kode.' },
    },
    {
      name: 'status',
      label: 'Status',
      type: 'select',
      required: true,
      defaultValue: 'active',
      options: [
        { label: 'Aktif', value: 'active' },
        { label: 'Segera hadir', value: 'soon' },
      ],
      admin: { position: 'sidebar' },
    },
    iconField('qr'),
    orderField,
    publishedField,
  ],
}

export const VideoPrompts: CollectionConfig = {
  slug: 'video-prompts',
  labels: { singular: 'Prompt Video', plural: 'Prompt Video' },
  access: publicRead,
  defaultSort: 'order',
  admin: {
    group,
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'model', 'order', 'published'],
    description: 'Daftar prompt yang tampil di halaman /tools/prompt-video. Pengunjung bisa menyalin prompt dengan satu klik.',
  },
  fields: [
    { name: 'title', label: 'Judul', type: 'text', required: true },
    { name: 'category', label: 'Kategori', type: 'text', admin: { description: 'Contoh: Produk, Sinematik, Kuliner. Dipakai untuk filter.' } },
    { name: 'model', label: 'Model AI (opsional)', type: 'text', admin: { description: 'Contoh: Veo 3, Sora, Kling.' } },
    {
      name: 'preview',
      label: 'Preview (gambar atau video)',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Unggah gambar (JPG/PNG/WebP) atau video pendek (MP4/WebM) hasil prompt ini.' },
    },
    { name: 'prompt', label: 'Prompt', type: 'textarea', required: true, admin: { rows: 8 } },
    orderField,
    publishedField,
  ],
}

export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  labels: { singular: 'Testimoni', plural: 'Testimoni' },
  access: publicRead,
  defaultSort: 'order',
  admin: {
    group,
    useAsTitle: 'name',
    defaultColumns: ['name', 'role', 'published'],
    description: 'Bagian testimoni hanya tampil jika ada minimal satu testimoni yang ditampilkan.',
  },
  fields: [
    { name: 'name', label: 'Nama', type: 'text', required: true },
    { name: 'role', label: 'Jabatan / usaha', type: 'text' },
    {
      name: 'title',
      label: 'Judul singkat (opsional)',
      type: 'text',
      admin: { description: 'Contoh: "Pengerjaan cepat". Tampil tebal di atas isi testimoni.' },
    },
    { name: 'quote', label: 'Testimoni', type: 'textarea', required: true },
    { name: 'photo', label: 'Foto (opsional)', type: 'upload', relationTo: 'media' },
    orderField,
    publishedField,
  ],
}

export const Faqs: CollectionConfig = {
  slug: 'faqs',
  labels: { singular: 'FAQ', plural: 'FAQ' },
  access: publicRead,
  defaultSort: 'order',
  admin: { group, useAsTitle: 'question', defaultColumns: ['question', 'order', 'published'] },
  fields: [
    { name: 'question', label: 'Pertanyaan', type: 'text', required: true },
    { name: 'answer', label: 'Jawaban', type: 'textarea', required: true },
    orderField,
    publishedField,
  ],
}
