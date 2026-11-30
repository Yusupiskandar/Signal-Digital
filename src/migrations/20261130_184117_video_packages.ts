import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

import { VIDEO_PACKAGE_SEED, VIDEO_PAGE, VIDEO_SERVICE } from '../seed-video'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`video_packages_features\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`video_packages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`video_packages_features_order_idx\` ON \`video_packages_features\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`video_packages_features_parent_id_idx\` ON \`video_packages_features\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`video_packages\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`category\` text DEFAULT 'satuan' NOT NULL,
  	\`name\` text NOT NULL,
  	\`price\` text NOT NULL,
  	\`price_note\` text,
  	\`original_price\` text,
  	\`promo_label\` text,
  	\`text\` text NOT NULL,
  	\`highlight\` integer DEFAULT false,
  	\`cta\` text DEFAULT 'Pesan via WhatsApp' NOT NULL,
  	\`wa_text\` text NOT NULL,
  	\`order\` numeric DEFAULT 0,
  	\`published\` integer DEFAULT true,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`video_packages_updated_at_idx\` ON \`video_packages\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`video_packages_created_at_idx\` ON \`video_packages\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`video_page_included\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`video_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`video_page_included_order_idx\` ON \`video_page_included\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`video_page_included_parent_id_idx\` ON \`video_page_included\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`video_page_excluded\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`video_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`video_page_excluded_order_idx\` ON \`video_page_excluded\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`video_page_excluded_parent_id_idx\` ON \`video_page_excluded\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`video_page_ekonomi_points\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`video_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`video_page_ekonomi_points_order_idx\` ON \`video_page_ekonomi_points\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`video_page_ekonomi_points_parent_id_idx\` ON \`video_page_ekonomi_points\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`video_page_terms\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`video_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`video_page_terms_order_idx\` ON \`video_page_terms\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`video_page_terms_parent_id_idx\` ON \`video_page_terms\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`video_page_addons\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`name\` text NOT NULL,
  	\`price\` text NOT NULL,
  	\`note\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`video_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`video_page_addons_order_idx\` ON \`video_page_addons\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`video_page_addons_parent_id_idx\` ON \`video_page_addons\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`video_page\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`satuan_note\` text,
  	\`bundle_note\` text,
  	\`bulanan_note\` text,
  	\`ekonomi_note\` text,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`ALTER TABLE \`services\` ADD \`link\` text;`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`video_packages_id\` integer REFERENCES video_packages(id);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_video_packages_id_idx\` ON \`payload_locked_documents_rels\` (\`video_packages_id\`);`)

  // Database yang sudah berisi (seed hanya jalan saat DB kosong): isi konten jasa video.
  const existing = await payload.find({ collection: 'services', limit: 100, depth: 0, req })
  if (existing.totalDocs === 0) return

  // Kartu "Konsultasi Digital" diganti kartu jasa video: disembunyikan (tidak dihapus) dan posisinya dipakai.
  if (!existing.docs.some((d) => d.link === '/jasa-video')) {
    const konsultasi = existing.docs.find((d) => d.title === 'Konsultasi Digital' && d.published)
    if (konsultasi) {
      await payload.update({ collection: 'services', id: konsultasi.id, data: { published: false }, req })
    }
    const order = konsultasi?.order ?? Math.max(-1, ...existing.docs.map((d) => d.order ?? 0)) + 1
    await payload.create({ collection: 'services', data: { ...VIDEO_SERVICE, order }, req })
  }

  // Pilihan "Kebutuhan" di form kontak: "Konsultasi Digital" diganti "Jasa Pembuatan Video".
  const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0, req })
  const needs = settings.leadNeeds ?? []
  if (!needs.some((n) => n.label === 'Jasa Pembuatan Video')) {
    const idx = needs.findIndex((n) => n.label === 'Konsultasi Digital')
    const label = { label: 'Jasa Pembuatan Video' }
    const next = idx >= 0 ? needs.map((n, i) => (i === idx ? label : n)) : [...needs.slice(0, -1), label, ...needs.slice(-1)]
    await payload.updateGlobal({ slug: 'site-settings', data: { leadNeeds: next }, req })
  }

  for (const data of VIDEO_PACKAGE_SEED) {
    await payload.create({ collection: 'video-packages', data, req })
  }
  await payload.updateGlobal({ slug: 'video-page', data: VIDEO_PAGE, req })
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DELETE FROM \`services_tags\` WHERE \`_parent_id\` IN (SELECT \`id\` FROM \`services\` WHERE \`link\` = '/jasa-video');`)
  await db.run(sql`DELETE FROM \`services\` WHERE \`link\` = '/jasa-video';`)
  await db.run(sql`UPDATE \`services\` SET \`published\` = 1 WHERE \`title\` = 'Konsultasi Digital';`)
  await db.run(sql`UPDATE \`site_settings_lead_needs\` SET \`label\` = 'Konsultasi Digital' WHERE \`label\` = 'Jasa Pembuatan Video';`)
  await db.run(sql`DROP TABLE \`video_packages_features\`;`)
  await db.run(sql`DROP TABLE \`video_packages\`;`)
  await db.run(sql`DROP TABLE \`video_page_included\`;`)
  await db.run(sql`DROP TABLE \`video_page_excluded\`;`)
  await db.run(sql`DROP TABLE \`video_page_ekonomi_points\`;`)
  await db.run(sql`DROP TABLE \`video_page_terms\`;`)
  await db.run(sql`DROP TABLE \`video_page_addons\`;`)
  await db.run(sql`DROP TABLE \`video_page\`;`)
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_payload_locked_documents_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`leads_id\` integer,
  	\`services_id\` integer,
  	\`portfolio_id\` integer,
  	\`programs_id\` integer,
  	\`tools_id\` integer,
  	\`video_prompts_id\` integer,
  	\`testimonials_id\` integer,
  	\`faqs_id\` integer,
  	\`media_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_locked_documents\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`leads_id\`) REFERENCES \`leads\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`services_id\`) REFERENCES \`services\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`portfolio_id\`) REFERENCES \`portfolio\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`programs_id\`) REFERENCES \`programs\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`tools_id\`) REFERENCES \`tools\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`video_prompts_id\`) REFERENCES \`video_prompts\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`testimonials_id\`) REFERENCES \`testimonials\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`faqs_id\`) REFERENCES \`faqs\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_payload_locked_documents_rels\`("id", "order", "parent_id", "path", "leads_id", "services_id", "portfolio_id", "programs_id", "tools_id", "video_prompts_id", "testimonials_id", "faqs_id", "media_id", "users_id") SELECT "id", "order", "parent_id", "path", "leads_id", "services_id", "portfolio_id", "programs_id", "tools_id", "video_prompts_id", "testimonials_id", "faqs_id", "media_id", "users_id" FROM \`payload_locked_documents_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_locked_documents_rels\`;`)
  await db.run(sql`ALTER TABLE \`__new_payload_locked_documents_rels\` RENAME TO \`payload_locked_documents_rels\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_order_idx\` ON \`payload_locked_documents_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_parent_idx\` ON \`payload_locked_documents_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_path_idx\` ON \`payload_locked_documents_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_leads_id_idx\` ON \`payload_locked_documents_rels\` (\`leads_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_services_id_idx\` ON \`payload_locked_documents_rels\` (\`services_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_portfolio_id_idx\` ON \`payload_locked_documents_rels\` (\`portfolio_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_programs_id_idx\` ON \`payload_locked_documents_rels\` (\`programs_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_tools_id_idx\` ON \`payload_locked_documents_rels\` (\`tools_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_video_prompts_id_idx\` ON \`payload_locked_documents_rels\` (\`video_prompts_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_testimonials_id_idx\` ON \`payload_locked_documents_rels\` (\`testimonials_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_faqs_id_idx\` ON \`payload_locked_documents_rels\` (\`faqs_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_media_id_idx\` ON \`payload_locked_documents_rels\` (\`media_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_users_id_idx\` ON \`payload_locked_documents_rels\` (\`users_id\`);`)
  await db.run(sql`ALTER TABLE \`services\` DROP COLUMN \`link\`;`)
}
