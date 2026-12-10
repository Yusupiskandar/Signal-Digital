import type { Metadata } from 'next'

import { Collapsible } from '@/components/Collapsible'
import { Icon } from '@/components/Icon'
import { Navbar } from '@/components/Navbar'
import { SiteFooter, WhatsAppFloat } from '@/components/SiteChrome'
import { btnAccent, btnGhost, btnPrimary, container, eyebrow, section, sectionTitle, waLink } from '@/components/ui'
import { VIDEO_PACKAGE_CATEGORIES } from '@/fields/videoPackages'
import { getSettings, getVideoPackages, getVideoPage } from '@/lib/payload'
import type { VideoPackage, VideoPage } from '@/payload-types'

// Harga selalu diambil terbaru dari CMS.
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Jasa Pembuatan Video Motion AI — Daftar Harga — Signal Digital',
  description:
    'Jasa pembuatan video motion AI untuk Shorts, Reels, TikTok, dan YouTube. Paket Ekonomi mulai Rp20 rb per video, bundle, dan langganan bulanan. Pesan via WhatsApp.',
  alternates: { canonical: '/jasa-video' },
}

const STEPS = [
  { title: 'Pilih paket', text: 'Tentukan paket yang paling sesuai, lalu klik tombol pesan untuk chat WhatsApp.' },
  { title: 'Kirim topik & brief', text: 'Ceritakan channel atau produk Anda. Topik bisa dari Anda, atau kami bantu riset idenya.' },
  { title: 'Kami produksi', text: 'Naskah, voice over, dan animasi dibuat, lalu hasilnya dikirim untuk Anda cek.' },
  { title: 'Revisi & terima file', text: 'Ajukan revisi sesuai jatah paket, lalu terima file MP4 siap upload.' },
]

const NOTE_KEY = {
  satuan: 'satuanNote',
  bundle: 'bundleNote',
  bulanan: 'bulananNote',
  ekonomi: 'ekonomiNote',
} as const satisfies Record<VideoPackage['category'], keyof VideoPage>

/**
 * Kategori yang sedang ditampilkan. Paket reguler (satuan, bundle, bulanan) disembunyikan sementara;
 * datanya tetap ada di CMS. Tambahkan kembali nilainya di sini untuk menampilkannya lagi.
 */
const VISIBLE_CATEGORIES: ReadonlySet<VideoPackage['category']> = new Set(['ekonomi'])

const UNIT: Record<string, number> = { rb: 1e3, ribu: 1e3, jt: 1e6, juta: 1e6 }

/**
 * Ambil angka rupiah dari teks harga: "Rp75.000" → [75000], "Rp150–350 rb" → [150000, 350000],
 * "Rp400 rb – 1 jt" → [400000, 1000000]. Teks yang tidak dikenali → null.
 */
function rupiah(text?: string | null): number[] | null {
  if (!text) return null
  const parts = text.replace(/\s/g, '').replace(/^Rp/i, '').split(/[–-]/)
  const parsed = parts.map((part) => part.match(/^(?:Rp)?(\d[\d.]*)(?:,(\d+))?(rb|ribu|jt|juta)?$/i))
  if (parsed.some((m) => !m)) return null
  // "Rp20–50 rb": ujung bawah tanpa satuan memakai satuan ujung atas.
  let unit = 1
  return parsed
    .reverse()
    .map((m) => {
      const [, int, dec, u] = m as RegExpMatchArray
      if (u) unit = UNIT[u.toLowerCase()]
      return Number(`${int.replace(/\./g, '')}.${dec ?? 0}`) * unit
    })
    .reverse()
}

/** Persen hemat dari harga coret ke harga promo (untuk kisaran: dari jumlah kedua ujung). */
function discountPercent(price: string, original?: string | null): number | null {
  const now = rupiah(price)
  const before = rupiah(original)
  if (!now || !before || now.length !== before.length) return null
  const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0)
  if (sum(before) <= sum(now)) return null
  return Math.round((1 - sum(now) / sum(before)) * 100)
}

const badge = 'whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold sm:px-3 sm:text-xs'

/** Lebar kartu: 1 / 2 / 3 per baris; baris terakhir yang tidak penuh tetap di tengah. */
const cardWidth = 'w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]'

function PackageCard({ pkg, whatsapp, muted }: { pkg: VideoPackage; whatsapp: string; muted?: boolean }) {
  const hl = pkg.highlight && !muted
  const discount = discountPercent(pkg.price, pkg.originalPrice)
  const promo = pkg.promoLabel || (discount ? 'Promo' : '')
  return (
    <article
      className={`${cardWidth} relative flex flex-col rounded-3xl p-8 transition duration-300 ${
        hl
          ? 'bg-brand-600 text-brand-100 shadow-soft'
          : muted
            ? 'border border-slate-200 bg-slate-50'
            : 'border border-slate-100 bg-white shadow-card hover:-translate-y-1 hover:shadow-soft'
      }`}
    >
      {(hl || promo) && (
        <div className="absolute -top-3 left-6 flex gap-1.5 sm:left-8 sm:gap-2">
          {hl && <span className={`${badge} bg-accent-500 text-ink`}>Rekomendasi</span>}
          {promo && (
            <span className={`${badge} bg-rose-600 text-white`}>
              {promo}
              {discount ? ` · Hemat ${discount}%` : ''}
            </span>
          )}
        </div>
      )}
      <h3 className={`text-xl ${hl ? 'text-white' : ''}`}>{pkg.name}</h3>
      <p className="mt-2 text-sm leading-relaxed">{pkg.text}</p>
      <div className="mt-6">
        {pkg.originalPrice && (
          <p className={`text-base font-medium line-through ${hl ? 'text-brand-200' : 'text-slate-400'}`}>
            <span className="sr-only">Harga normal </span>
            {pkg.originalPrice}
          </p>
        )}
        <p className={`text-3xl font-bold ${hl ? 'text-white' : pkg.originalPrice ? 'text-rose-600' : 'text-ink'}`}>{pkg.price}</p>
        {pkg.priceNote && <p className={`mt-1 text-sm ${hl ? 'text-brand-100' : 'text-slate-500'}`}>{pkg.priceNote}</p>}
      </div>
      {pkg.features && pkg.features.length > 0 && (
        <ul className="mt-7 flex-1 space-y-3">
          {pkg.features.map((f) => (
            <li key={f.id ?? f.label} className={`flex items-start gap-3 text-sm ${hl ? 'text-white' : 'text-slate-700'}`}>
              <span
                className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${hl ? 'bg-white/15' : 'bg-brand-50 text-brand-600'}`}
              >
                <Icon name="check" className="h-3.5 w-3.5" />
              </span>
              {f.label}
            </li>
          ))}
        </ul>
      )}
      <a
        href={waLink(whatsapp, pkg.waText)}
        target="_blank"
        rel="noopener"
        className={`${hl ? btnAccent : muted ? btnGhost : btnPrimary} mt-8 w-full`}
      >
        {pkg.cta} <Icon name="arrow" className="h-4 w-4" />
      </a>
    </article>
  )
}

function CheckList({ items, tone }: { items: { id?: string | null; label: string }[]; tone: 'yes' | 'no' }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((it) => (
        <li key={it.id ?? it.label} className="flex items-start gap-3 text-sm text-slate-700">
          <span
            className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${tone === 'yes' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}
          >
            <Icon name={tone === 'yes' ? 'check' : 'x'} className="h-3.5 w-3.5" />
          </span>
          {it.label}
        </li>
      ))}
    </ul>
  )
}

export default async function JasaVideoPage() {
  const [s, packages, page] = await Promise.all([getSettings(), getVideoPackages(), getVideoPage()])
  const consultText = 'Halo Signal Digital, saya ingin konsultasi jasa pembuatan video.'

  const groups = VIDEO_PACKAGE_CATEGORIES.filter((cat) => VISIBLE_CATEGORIES.has(cat.value)).map((cat) => ({
    ...cat,
    note: page[NOTE_KEY[cat.value]],
    items: packages.filter((p) => p.category === cat.value),
  })).filter((g) => g.items.length > 0)

  const included = page.included ?? []
  const excluded = page.excluded ?? []
  const terms = page.terms ?? []
  const addons = page.addons ?? []
  const ekonomiPoints = page.ekonomiPoints ?? []

  return (
    <>
      <Navbar />
      <main>
        {/* ============ HERO ============ */}
        <section className="bg-gradient-to-b from-brand-50 via-white to-white pb-12 pt-32 lg:pt-40">
          <div className={`${container} text-center`}>
            <span className={eyebrow}>
              <Icon name="video" className="h-4 w-4" /> Jasa Pembuatan Video
            </span>
            <h1 className="mx-auto mt-5 max-w-3xl text-4xl leading-tight sm:text-5xl">
              Video motion AI, dari ide sampai <span className="text-brand-600">siap upload</span>.
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed">
              Konten Shorts, Reels, TikTok, dan YouTube untuk channel maupun bisnis Anda. Harga jelas di depan, pilih per video,
              bundle, atau langganan bulanan.
            </p>
            {groups.length > 1 && (
              <nav aria-label="Kategori paket" className="mt-8 flex flex-wrap justify-center gap-3">
                {groups.map((g) => (
                  <a key={g.value} href={`#${g.value}`} className={btnGhost}>
                    {g.label}
                  </a>
                ))}
              </nav>
            )}
          </div>
        </section>

        {/* ============ TERMASUK / TIDAK TERMASUK ============ */}
        {(included.length > 0 || excluded.length > 0) && (
          <section className="pb-8">
            <div className={`${container} grid items-start gap-6 md:grid-cols-2`}>
              {included.length > 0 && (
                <Collapsible title="Termasuk di semua paket" className="rounded-3xl border border-emerald-100 bg-white p-7 shadow-card">
                  <CheckList items={included} tone="yes" />
                </Collapsible>
              )}
              {excluded.length > 0 && (
                <Collapsible title="Tidak termasuk" className="rounded-3xl border border-slate-100 bg-white p-7 shadow-card">
                  <CheckList items={excluded} tone="no" />
                </Collapsible>
              )}
            </div>
          </section>
        )}

        {/* ============ PAKET PER KATEGORI ============ */}
        {groups.length > 0 ? (
          groups.map((g) => {
            // Ekonomi diredam hanya bila tampil berdampingan dengan paket reguler.
            const isEkonomi = g.value === 'ekonomi'
            const muted = isEkonomi && groups.length > 1
            return (
              <section key={g.value} id={g.value} className={`scroll-mt-24 py-14 lg:py-16 ${muted ? 'bg-slate-50' : ''}`}>
                <div className={container}>
                  <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-2xl sm:text-3xl">{g.title}</h2>
                    {g.note && <p className="mt-3 leading-relaxed">{g.note}</p>}
                  </div>
                  <div className="mt-12 flex flex-wrap justify-center gap-6">
                    {g.items.map((pkg) => (
                      <PackageCard key={pkg.id} pkg={pkg} whatsapp={s.whatsapp} muted={muted} />
                    ))}
                  </div>
                  {muted && ekonomiPoints.length > 0 && (
                    <div className="mx-auto mt-10 max-w-3xl rounded-3xl border border-slate-200 bg-white p-7">
                      <h3 className="text-lg">Beda Paket Ekonomi dengan paket reguler</h3>
                      <ul className="mt-4 grid gap-x-6 gap-y-2 text-sm text-slate-700 sm:grid-cols-2">
                        {ekonomiPoints.map((p) => (
                          <li key={p.id ?? p.label} className="flex gap-2">
                            <span className="text-slate-400">•</span>
                            {p.label}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </section>
            )
          })
        ) : (
          <section className="py-14">
            <div className="mx-auto max-w-xl rounded-3xl border border-slate-100 bg-white p-10 text-center shadow-card">
              <h2 className="text-xl">Daftar paket sedang kami siapkan.</h2>
              <p className="mt-3 text-sm">Sementara itu, ceritakan kebutuhan video Anda dan kami kirimkan penawarannya.</p>
              <a href={waLink(s.whatsapp, consultText)} target="_blank" rel="noopener" className={`${btnPrimary} mt-6`}>
                Tanya harga via WhatsApp <Icon name="arrow" className="h-4 w-4" />
              </a>
            </div>
          </section>
        )}

        {/* ============ KETENTUAN & BIAYA TAMBAHAN ============ */}
        {(terms.length > 0 || addons.length > 0) && (
          <section className="py-14 lg:py-16">
            <div className={`${container} grid items-start gap-6 lg:grid-cols-5`}>
              {addons.length > 0 && (
                <Collapsible title="Biaya tambahan" className="rounded-3xl border border-slate-100 bg-white p-7 shadow-card lg:col-span-3">
                  <dl className="mt-5 divide-y divide-slate-100">
                    {addons.map((a) => (
                      <div key={a.id ?? a.name} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                        <dt>
                          <span className="font-semibold text-ink">{a.name}</span>
                          {a.note && <span className="mt-1 block text-sm text-slate-500">{a.note}</span>}
                        </dt>
                        <dd className="shrink-0 font-semibold text-brand-600">{a.price}</dd>
                      </div>
                    ))}
                  </dl>
                </Collapsible>
              )}
              {terms.length > 0 && (
                <Collapsible title="Ketentuan paket" className="rounded-3xl bg-amber-50 p-7 lg:col-span-2">
                  <ul className="mt-5 space-y-3 text-sm text-slate-700">
                    {terms.map((t) => (
                      <li key={t.id ?? t.label} className="flex gap-2">
                        <span className="text-accent-600">•</span>
                        {t.label}
                      </li>
                    ))}
                  </ul>
                </Collapsible>
              )}
            </div>
          </section>
        )}

        {/* ============ CARA PESAN ============ */}
        <section className={`${section} bg-slate-50`}>
          <div className={container}>
            <div className="mx-auto max-w-2xl text-center">
              <span className={eyebrow}>Cara Pesan</span>
              <h2 className={sectionTitle}>Mudah, cukup lewat WhatsApp.</h2>
            </div>
            <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((step, i) => (
                <li key={step.title} className="rounded-3xl border border-slate-100 bg-white p-7 shadow-card">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-600 text-sm font-semibold text-white">{i + 1}</span>
                  <h3 className="mt-5 text-lg">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ============ CTA ============ */}
        <section className={section}>
          <div className={container}>
            <div className="relative overflow-hidden rounded-[2rem] bg-ink px-8 py-14 text-center sm:px-14">
              <span className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/5" />
              <h2 className="relative text-3xl text-white">Masih bingung pilih paket?</h2>
              <p className="relative mx-auto mt-4 max-w-xl text-slate-300">
                Konsultasi gratis. Ceritakan channel atau produk Anda, kami bantu rekomendasikan paket yang paling pas.
              </p>
              <div className="relative mt-8 flex flex-wrap justify-center gap-4">
                <a href={waLink(s.whatsapp, consultText)} target="_blank" rel="noopener" className={btnAccent}>
                  Konsultasi via WhatsApp <Icon name="arrow" className="h-4 w-4" />
                </a>
                <a href="/tools/prompt-video" className={btnGhost}>
                  Lihat contoh prompt video AI
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter s={s} />
      <WhatsAppFloat number={s.whatsapp} />
    </>
  )
}
