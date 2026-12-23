import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`interviews_blocks_heading\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`level\` text DEFAULT 'h2',
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`interviews\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`interviews_blocks_heading_order_idx\` ON \`interviews_blocks_heading\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`interviews_blocks_heading_parent_id_idx\` ON \`interviews_blocks_heading\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`interviews_blocks_heading_path_idx\` ON \`interviews_blocks_heading\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`interviews_blocks_text\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`content\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`interviews\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`interviews_blocks_text_order_idx\` ON \`interviews_blocks_text\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`interviews_blocks_text_parent_id_idx\` ON \`interviews_blocks_text\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`interviews_blocks_text_path_idx\` ON \`interviews_blocks_text\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`interviews_blocks_qa\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`question\` text,
  	\`answer\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`interviews\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`interviews_blocks_qa_order_idx\` ON \`interviews_blocks_qa\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`interviews_blocks_qa_parent_id_idx\` ON \`interviews_blocks_qa\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`interviews_blocks_qa_path_idx\` ON \`interviews_blocks_qa\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`interviews_blocks_image\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	\`caption\` text,
  	\`size\` text DEFAULT 'normal',
  	\`block_name\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`interviews\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`interviews_blocks_image_order_idx\` ON \`interviews_blocks_image\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`interviews_blocks_image_parent_id_idx\` ON \`interviews_blocks_image\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`interviews_blocks_image_path_idx\` ON \`interviews_blocks_image\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`interviews_blocks_image_image_idx\` ON \`interviews_blocks_image\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`interviews_blocks_gallery\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`interviews\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`interviews_blocks_gallery_order_idx\` ON \`interviews_blocks_gallery\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`interviews_blocks_gallery_parent_id_idx\` ON \`interviews_blocks_gallery\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`interviews_blocks_gallery_path_idx\` ON \`interviews_blocks_gallery\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`interviews_blocks_quote\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`source\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`interviews\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`interviews_blocks_quote_order_idx\` ON \`interviews_blocks_quote\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`interviews_blocks_quote_parent_id_idx\` ON \`interviews_blocks_quote\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`interviews_blocks_quote_path_idx\` ON \`interviews_blocks_quote\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`interviews_blocks_link\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text,
  	\`url\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`interviews\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`interviews_blocks_link_order_idx\` ON \`interviews_blocks_link\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`interviews_blocks_link_parent_id_idx\` ON \`interviews_blocks_link\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`interviews_blocks_link_path_idx\` ON \`interviews_blocks_link\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`interviews\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`person_name\` text,
  	\`company\` text,
  	\`job_title\` text,
  	\`short_profile\` text,
  	\`portrait_id\` integer,
  	\`main_image_id\` integer,
  	\`thumbnail_id\` integer,
  	\`excerpt\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`seo_image_id\` integer,
  	\`published_at\` text,
  	\`slug\` text,
  	\`category_id\` integer,
  	\`writer_id\` integer,
  	\`photographer_id\` integer,
  	\`created_by_id\` integer,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`_status\` text DEFAULT 'draft',
  	FOREIGN KEY (\`portrait_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`main_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`thumbnail_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`seo_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`category_id\`) REFERENCES \`categories\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`writer_id\`) REFERENCES \`members\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`photographer_id\`) REFERENCES \`members\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`created_by_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`interviews_portrait_idx\` ON \`interviews\` (\`portrait_id\`);`)
  await db.run(sql`CREATE INDEX \`interviews_main_image_idx\` ON \`interviews\` (\`main_image_id\`);`)
  await db.run(sql`CREATE INDEX \`interviews_thumbnail_idx\` ON \`interviews\` (\`thumbnail_id\`);`)
  await db.run(sql`CREATE INDEX \`interviews_seo_seo_image_idx\` ON \`interviews\` (\`seo_image_id\`);`)
  await db.run(sql`CREATE INDEX \`interviews_published_at_idx\` ON \`interviews\` (\`published_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`interviews_slug_idx\` ON \`interviews\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`interviews_category_idx\` ON \`interviews\` (\`category_id\`);`)
  await db.run(sql`CREATE INDEX \`interviews_writer_idx\` ON \`interviews\` (\`writer_id\`);`)
  await db.run(sql`CREATE INDEX \`interviews_photographer_idx\` ON \`interviews\` (\`photographer_id\`);`)
  await db.run(sql`CREATE INDEX \`interviews_created_by_idx\` ON \`interviews\` (\`created_by_id\`);`)
  await db.run(sql`CREATE INDEX \`interviews_updated_at_idx\` ON \`interviews\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`interviews_created_at_idx\` ON \`interviews\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`interviews__status_idx\` ON \`interviews\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`interviews_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`media_id\` integer,
  	\`interviews_id\` integer,
  	\`photographers_eye_id\` integer,
  	\`features_id\` integer,
  	\`tags_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`interviews\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`interviews_id\`) REFERENCES \`interviews\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`photographers_eye_id\`) REFERENCES \`photographers_eye\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`features_id\`) REFERENCES \`features\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`tags_id\`) REFERENCES \`tags\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`interviews_rels_order_idx\` ON \`interviews_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`interviews_rels_parent_idx\` ON \`interviews_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`interviews_rels_path_idx\` ON \`interviews_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`interviews_rels_media_id_idx\` ON \`interviews_rels\` (\`media_id\`);`)
  await db.run(sql`CREATE INDEX \`interviews_rels_interviews_id_idx\` ON \`interviews_rels\` (\`interviews_id\`);`)
  await db.run(sql`CREATE INDEX \`interviews_rels_photographers_eye_id_idx\` ON \`interviews_rels\` (\`photographers_eye_id\`);`)
  await db.run(sql`CREATE INDEX \`interviews_rels_features_id_idx\` ON \`interviews_rels\` (\`features_id\`);`)
  await db.run(sql`CREATE INDEX \`interviews_rels_tags_id_idx\` ON \`interviews_rels\` (\`tags_id\`);`)
  await db.run(sql`CREATE TABLE \`_interviews_v_blocks_heading\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`level\` text DEFAULT 'h2',
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_interviews_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_interviews_v_blocks_heading_order_idx\` ON \`_interviews_v_blocks_heading\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_blocks_heading_parent_id_idx\` ON \`_interviews_v_blocks_heading\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_blocks_heading_path_idx\` ON \`_interviews_v_blocks_heading\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_interviews_v_blocks_text\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`content\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_interviews_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_interviews_v_blocks_text_order_idx\` ON \`_interviews_v_blocks_text\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_blocks_text_parent_id_idx\` ON \`_interviews_v_blocks_text\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_blocks_text_path_idx\` ON \`_interviews_v_blocks_text\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_interviews_v_blocks_qa\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`question\` text,
  	\`answer\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_interviews_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_interviews_v_blocks_qa_order_idx\` ON \`_interviews_v_blocks_qa\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_blocks_qa_parent_id_idx\` ON \`_interviews_v_blocks_qa\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_blocks_qa_path_idx\` ON \`_interviews_v_blocks_qa\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_interviews_v_blocks_image\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	\`caption\` text,
  	\`size\` text DEFAULT 'normal',
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_interviews_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_interviews_v_blocks_image_order_idx\` ON \`_interviews_v_blocks_image\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_blocks_image_parent_id_idx\` ON \`_interviews_v_blocks_image\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_blocks_image_path_idx\` ON \`_interviews_v_blocks_image\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_blocks_image_image_idx\` ON \`_interviews_v_blocks_image\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`_interviews_v_blocks_gallery\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_interviews_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_interviews_v_blocks_gallery_order_idx\` ON \`_interviews_v_blocks_gallery\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_blocks_gallery_parent_id_idx\` ON \`_interviews_v_blocks_gallery\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_blocks_gallery_path_idx\` ON \`_interviews_v_blocks_gallery\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_interviews_v_blocks_quote\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`source\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_interviews_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_interviews_v_blocks_quote_order_idx\` ON \`_interviews_v_blocks_quote\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_blocks_quote_parent_id_idx\` ON \`_interviews_v_blocks_quote\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_blocks_quote_path_idx\` ON \`_interviews_v_blocks_quote\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_interviews_v_blocks_link\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text,
  	\`url\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_interviews_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_interviews_v_blocks_link_order_idx\` ON \`_interviews_v_blocks_link\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_blocks_link_parent_id_idx\` ON \`_interviews_v_blocks_link\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_blocks_link_path_idx\` ON \`_interviews_v_blocks_link\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_interviews_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_title\` text,
  	\`version_person_name\` text,
  	\`version_company\` text,
  	\`version_job_title\` text,
  	\`version_short_profile\` text,
  	\`version_portrait_id\` integer,
  	\`version_main_image_id\` integer,
  	\`version_thumbnail_id\` integer,
  	\`version_excerpt\` text,
  	\`version_seo_title\` text,
  	\`version_seo_description\` text,
  	\`version_seo_image_id\` integer,
  	\`version_published_at\` text,
  	\`version_slug\` text,
  	\`version_category_id\` integer,
  	\`version_writer_id\` integer,
  	\`version_photographer_id\` integer,
  	\`version_created_by_id\` integer,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`interviews\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_portrait_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_main_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_thumbnail_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_seo_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_category_id\`) REFERENCES \`categories\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_writer_id\`) REFERENCES \`members\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_photographer_id\`) REFERENCES \`members\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_created_by_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_interviews_v_parent_idx\` ON \`_interviews_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_version_version_portrait_idx\` ON \`_interviews_v\` (\`version_portrait_id\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_version_version_main_image_idx\` ON \`_interviews_v\` (\`version_main_image_id\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_version_version_thumbnail_idx\` ON \`_interviews_v\` (\`version_thumbnail_id\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_version_seo_version_seo_image_idx\` ON \`_interviews_v\` (\`version_seo_image_id\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_version_version_published_at_idx\` ON \`_interviews_v\` (\`version_published_at\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_version_version_slug_idx\` ON \`_interviews_v\` (\`version_slug\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_version_version_category_idx\` ON \`_interviews_v\` (\`version_category_id\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_version_version_writer_idx\` ON \`_interviews_v\` (\`version_writer_id\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_version_version_photographer_idx\` ON \`_interviews_v\` (\`version_photographer_id\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_version_version_created_by_idx\` ON \`_interviews_v\` (\`version_created_by_id\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_version_version_updated_at_idx\` ON \`_interviews_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_version_version_created_at_idx\` ON \`_interviews_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_version_version__status_idx\` ON \`_interviews_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_created_at_idx\` ON \`_interviews_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_updated_at_idx\` ON \`_interviews_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_latest_idx\` ON \`_interviews_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE \`_interviews_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`media_id\` integer,
  	\`interviews_id\` integer,
  	\`photographers_eye_id\` integer,
  	\`features_id\` integer,
  	\`tags_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_interviews_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`interviews_id\`) REFERENCES \`interviews\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`photographers_eye_id\`) REFERENCES \`photographers_eye\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`features_id\`) REFERENCES \`features\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`tags_id\`) REFERENCES \`tags\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_interviews_v_rels_order_idx\` ON \`_interviews_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_rels_parent_idx\` ON \`_interviews_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_rels_path_idx\` ON \`_interviews_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_rels_media_id_idx\` ON \`_interviews_v_rels\` (\`media_id\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_rels_interviews_id_idx\` ON \`_interviews_v_rels\` (\`interviews_id\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_rels_photographers_eye_id_idx\` ON \`_interviews_v_rels\` (\`photographers_eye_id\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_rels_features_id_idx\` ON \`_interviews_v_rels\` (\`features_id\`);`)
  await db.run(sql`CREATE INDEX \`_interviews_v_rels_tags_id_idx\` ON \`_interviews_v_rels\` (\`tags_id\`);`)
  await db.run(sql`CREATE TABLE \`photographers_eye_blocks_heading\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`level\` text DEFAULT 'h2',
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`photographers_eye\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`photographers_eye_blocks_heading_order_idx\` ON \`photographers_eye_blocks_heading\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_blocks_heading_parent_id_idx\` ON \`photographers_eye_blocks_heading\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_blocks_heading_path_idx\` ON \`photographers_eye_blocks_heading\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`photographers_eye_blocks_text\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`content\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`photographers_eye\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`photographers_eye_blocks_text_order_idx\` ON \`photographers_eye_blocks_text\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_blocks_text_parent_id_idx\` ON \`photographers_eye_blocks_text\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_blocks_text_path_idx\` ON \`photographers_eye_blocks_text\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`photographers_eye_blocks_qa\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`question\` text,
  	\`answer\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`photographers_eye\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`photographers_eye_blocks_qa_order_idx\` ON \`photographers_eye_blocks_qa\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_blocks_qa_parent_id_idx\` ON \`photographers_eye_blocks_qa\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_blocks_qa_path_idx\` ON \`photographers_eye_blocks_qa\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`photographers_eye_blocks_image\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	\`caption\` text,
  	\`size\` text DEFAULT 'normal',
  	\`block_name\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`photographers_eye\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`photographers_eye_blocks_image_order_idx\` ON \`photographers_eye_blocks_image\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_blocks_image_parent_id_idx\` ON \`photographers_eye_blocks_image\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_blocks_image_path_idx\` ON \`photographers_eye_blocks_image\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_blocks_image_image_idx\` ON \`photographers_eye_blocks_image\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`photographers_eye_blocks_gallery\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`photographers_eye\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`photographers_eye_blocks_gallery_order_idx\` ON \`photographers_eye_blocks_gallery\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_blocks_gallery_parent_id_idx\` ON \`photographers_eye_blocks_gallery\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_blocks_gallery_path_idx\` ON \`photographers_eye_blocks_gallery\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`photographers_eye_blocks_quote\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`source\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`photographers_eye\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`photographers_eye_blocks_quote_order_idx\` ON \`photographers_eye_blocks_quote\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_blocks_quote_parent_id_idx\` ON \`photographers_eye_blocks_quote\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_blocks_quote_path_idx\` ON \`photographers_eye_blocks_quote\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`photographers_eye_blocks_link\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text,
  	\`url\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`photographers_eye\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`photographers_eye_blocks_link_order_idx\` ON \`photographers_eye_blocks_link\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_blocks_link_parent_id_idx\` ON \`photographers_eye_blocks_link\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_blocks_link_path_idx\` ON \`photographers_eye_blocks_link\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`photographers_eye_photos\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	\`caption\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`photographers_eye\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`photographers_eye_photos_order_idx\` ON \`photographers_eye_photos\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_photos_parent_id_idx\` ON \`photographers_eye_photos\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_photos_image_idx\` ON \`photographers_eye_photos\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`photographers_eye\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`person_name\` text,
  	\`company\` text,
  	\`credit\` text,
  	\`main_image_id\` integer,
  	\`thumbnail_id\` integer,
  	\`excerpt\` text,
  	\`interview_id\` integer,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`seo_image_id\` integer,
  	\`published_at\` text,
  	\`slug\` text,
  	\`category_id\` integer,
  	\`writer_id\` integer,
  	\`photographer_id\` integer,
  	\`created_by_id\` integer,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`_status\` text DEFAULT 'draft',
  	FOREIGN KEY (\`main_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`thumbnail_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`interview_id\`) REFERENCES \`interviews\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`seo_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`category_id\`) REFERENCES \`categories\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`writer_id\`) REFERENCES \`members\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`photographer_id\`) REFERENCES \`members\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`created_by_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`photographers_eye_main_image_idx\` ON \`photographers_eye\` (\`main_image_id\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_thumbnail_idx\` ON \`photographers_eye\` (\`thumbnail_id\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_interview_idx\` ON \`photographers_eye\` (\`interview_id\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_seo_seo_image_idx\` ON \`photographers_eye\` (\`seo_image_id\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_published_at_idx\` ON \`photographers_eye\` (\`published_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`photographers_eye_slug_idx\` ON \`photographers_eye\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_category_idx\` ON \`photographers_eye\` (\`category_id\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_writer_idx\` ON \`photographers_eye\` (\`writer_id\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_photographer_idx\` ON \`photographers_eye\` (\`photographer_id\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_created_by_idx\` ON \`photographers_eye\` (\`created_by_id\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_updated_at_idx\` ON \`photographers_eye\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_created_at_idx\` ON \`photographers_eye\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye__status_idx\` ON \`photographers_eye\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`photographers_eye_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`media_id\` integer,
  	\`interviews_id\` integer,
  	\`photographers_eye_id\` integer,
  	\`features_id\` integer,
  	\`tags_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`photographers_eye\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`interviews_id\`) REFERENCES \`interviews\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`photographers_eye_id\`) REFERENCES \`photographers_eye\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`features_id\`) REFERENCES \`features\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`tags_id\`) REFERENCES \`tags\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`photographers_eye_rels_order_idx\` ON \`photographers_eye_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_rels_parent_idx\` ON \`photographers_eye_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_rels_path_idx\` ON \`photographers_eye_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_rels_media_id_idx\` ON \`photographers_eye_rels\` (\`media_id\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_rels_interviews_id_idx\` ON \`photographers_eye_rels\` (\`interviews_id\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_rels_photographers_eye_id_idx\` ON \`photographers_eye_rels\` (\`photographers_eye_id\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_rels_features_id_idx\` ON \`photographers_eye_rels\` (\`features_id\`);`)
  await db.run(sql`CREATE INDEX \`photographers_eye_rels_tags_id_idx\` ON \`photographers_eye_rels\` (\`tags_id\`);`)
  await db.run(sql`CREATE TABLE \`_photographers_eye_v_blocks_heading\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`level\` text DEFAULT 'h2',
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_photographers_eye_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_blocks_heading_order_idx\` ON \`_photographers_eye_v_blocks_heading\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_blocks_heading_parent_id_idx\` ON \`_photographers_eye_v_blocks_heading\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_blocks_heading_path_idx\` ON \`_photographers_eye_v_blocks_heading\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_photographers_eye_v_blocks_text\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`content\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_photographers_eye_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_blocks_text_order_idx\` ON \`_photographers_eye_v_blocks_text\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_blocks_text_parent_id_idx\` ON \`_photographers_eye_v_blocks_text\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_blocks_text_path_idx\` ON \`_photographers_eye_v_blocks_text\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_photographers_eye_v_blocks_qa\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`question\` text,
  	\`answer\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_photographers_eye_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_blocks_qa_order_idx\` ON \`_photographers_eye_v_blocks_qa\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_blocks_qa_parent_id_idx\` ON \`_photographers_eye_v_blocks_qa\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_blocks_qa_path_idx\` ON \`_photographers_eye_v_blocks_qa\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_photographers_eye_v_blocks_image\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	\`caption\` text,
  	\`size\` text DEFAULT 'normal',
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_photographers_eye_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_blocks_image_order_idx\` ON \`_photographers_eye_v_blocks_image\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_blocks_image_parent_id_idx\` ON \`_photographers_eye_v_blocks_image\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_blocks_image_path_idx\` ON \`_photographers_eye_v_blocks_image\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_blocks_image_image_idx\` ON \`_photographers_eye_v_blocks_image\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`_photographers_eye_v_blocks_gallery\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_photographers_eye_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_blocks_gallery_order_idx\` ON \`_photographers_eye_v_blocks_gallery\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_blocks_gallery_parent_id_idx\` ON \`_photographers_eye_v_blocks_gallery\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_blocks_gallery_path_idx\` ON \`_photographers_eye_v_blocks_gallery\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_photographers_eye_v_blocks_quote\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`source\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_photographers_eye_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_blocks_quote_order_idx\` ON \`_photographers_eye_v_blocks_quote\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_blocks_quote_parent_id_idx\` ON \`_photographers_eye_v_blocks_quote\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_blocks_quote_path_idx\` ON \`_photographers_eye_v_blocks_quote\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_photographers_eye_v_blocks_link\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text,
  	\`url\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_photographers_eye_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_blocks_link_order_idx\` ON \`_photographers_eye_v_blocks_link\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_blocks_link_parent_id_idx\` ON \`_photographers_eye_v_blocks_link\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_blocks_link_path_idx\` ON \`_photographers_eye_v_blocks_link\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_photographers_eye_v_version_photos\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	\`caption\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_photographers_eye_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_version_photos_order_idx\` ON \`_photographers_eye_v_version_photos\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_version_photos_parent_id_idx\` ON \`_photographers_eye_v_version_photos\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_version_photos_image_idx\` ON \`_photographers_eye_v_version_photos\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`_photographers_eye_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_title\` text,
  	\`version_person_name\` text,
  	\`version_company\` text,
  	\`version_credit\` text,
  	\`version_main_image_id\` integer,
  	\`version_thumbnail_id\` integer,
  	\`version_excerpt\` text,
  	\`version_interview_id\` integer,
  	\`version_seo_title\` text,
  	\`version_seo_description\` text,
  	\`version_seo_image_id\` integer,
  	\`version_published_at\` text,
  	\`version_slug\` text,
  	\`version_category_id\` integer,
  	\`version_writer_id\` integer,
  	\`version_photographer_id\` integer,
  	\`version_created_by_id\` integer,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`photographers_eye\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_main_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_thumbnail_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_interview_id\`) REFERENCES \`interviews\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_seo_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_category_id\`) REFERENCES \`categories\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_writer_id\`) REFERENCES \`members\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_photographer_id\`) REFERENCES \`members\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_created_by_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_parent_idx\` ON \`_photographers_eye_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_version_version_main_image_idx\` ON \`_photographers_eye_v\` (\`version_main_image_id\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_version_version_thumbnail_idx\` ON \`_photographers_eye_v\` (\`version_thumbnail_id\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_version_version_interview_idx\` ON \`_photographers_eye_v\` (\`version_interview_id\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_version_seo_version_seo_image_idx\` ON \`_photographers_eye_v\` (\`version_seo_image_id\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_version_version_published_at_idx\` ON \`_photographers_eye_v\` (\`version_published_at\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_version_version_slug_idx\` ON \`_photographers_eye_v\` (\`version_slug\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_version_version_category_idx\` ON \`_photographers_eye_v\` (\`version_category_id\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_version_version_writer_idx\` ON \`_photographers_eye_v\` (\`version_writer_id\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_version_version_photographer_idx\` ON \`_photographers_eye_v\` (\`version_photographer_id\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_version_version_created_by_idx\` ON \`_photographers_eye_v\` (\`version_created_by_id\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_version_version_updated_at_idx\` ON \`_photographers_eye_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_version_version_created_at_idx\` ON \`_photographers_eye_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_version_version__status_idx\` ON \`_photographers_eye_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_created_at_idx\` ON \`_photographers_eye_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_updated_at_idx\` ON \`_photographers_eye_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_latest_idx\` ON \`_photographers_eye_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE \`_photographers_eye_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`media_id\` integer,
  	\`interviews_id\` integer,
  	\`photographers_eye_id\` integer,
  	\`features_id\` integer,
  	\`tags_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_photographers_eye_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`interviews_id\`) REFERENCES \`interviews\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`photographers_eye_id\`) REFERENCES \`photographers_eye\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`features_id\`) REFERENCES \`features\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`tags_id\`) REFERENCES \`tags\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_rels_order_idx\` ON \`_photographers_eye_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_rels_parent_idx\` ON \`_photographers_eye_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_rels_path_idx\` ON \`_photographers_eye_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_rels_media_id_idx\` ON \`_photographers_eye_v_rels\` (\`media_id\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_rels_interviews_id_idx\` ON \`_photographers_eye_v_rels\` (\`interviews_id\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_rels_photographers_eye_id_idx\` ON \`_photographers_eye_v_rels\` (\`photographers_eye_id\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_rels_features_id_idx\` ON \`_photographers_eye_v_rels\` (\`features_id\`);`)
  await db.run(sql`CREATE INDEX \`_photographers_eye_v_rels_tags_id_idx\` ON \`_photographers_eye_v_rels\` (\`tags_id\`);`)
  await db.run(sql`CREATE TABLE \`features_blocks_heading\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`level\` text DEFAULT 'h2',
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`features\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`features_blocks_heading_order_idx\` ON \`features_blocks_heading\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`features_blocks_heading_parent_id_idx\` ON \`features_blocks_heading\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`features_blocks_heading_path_idx\` ON \`features_blocks_heading\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`features_blocks_text\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`content\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`features\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`features_blocks_text_order_idx\` ON \`features_blocks_text\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`features_blocks_text_parent_id_idx\` ON \`features_blocks_text\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`features_blocks_text_path_idx\` ON \`features_blocks_text\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`features_blocks_qa\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`question\` text,
  	\`answer\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`features\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`features_blocks_qa_order_idx\` ON \`features_blocks_qa\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`features_blocks_qa_parent_id_idx\` ON \`features_blocks_qa\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`features_blocks_qa_path_idx\` ON \`features_blocks_qa\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`features_blocks_image\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	\`caption\` text,
  	\`size\` text DEFAULT 'normal',
  	\`block_name\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`features\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`features_blocks_image_order_idx\` ON \`features_blocks_image\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`features_blocks_image_parent_id_idx\` ON \`features_blocks_image\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`features_blocks_image_path_idx\` ON \`features_blocks_image\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`features_blocks_image_image_idx\` ON \`features_blocks_image\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`features_blocks_gallery\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`features\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`features_blocks_gallery_order_idx\` ON \`features_blocks_gallery\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`features_blocks_gallery_parent_id_idx\` ON \`features_blocks_gallery\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`features_blocks_gallery_path_idx\` ON \`features_blocks_gallery\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`features_blocks_quote\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`source\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`features\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`features_blocks_quote_order_idx\` ON \`features_blocks_quote\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`features_blocks_quote_parent_id_idx\` ON \`features_blocks_quote\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`features_blocks_quote_path_idx\` ON \`features_blocks_quote\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`features_blocks_link\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text,
  	\`url\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`features\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`features_blocks_link_order_idx\` ON \`features_blocks_link\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`features_blocks_link_parent_id_idx\` ON \`features_blocks_link\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`features_blocks_link_path_idx\` ON \`features_blocks_link\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`features_company_info_rows\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text,
  	\`value\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`features\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`features_company_info_rows_order_idx\` ON \`features_company_info_rows\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`features_company_info_rows_parent_id_idx\` ON \`features_company_info_rows\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`features\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`company_name\` text,
  	\`main_image_id\` integer,
  	\`thumbnail_id\` integer,
  	\`excerpt\` text,
  	\`company_info_summary\` text,
  	\`company_info_address\` text,
  	\`company_info_website\` text,
  	\`company_info_business\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`seo_image_id\` integer,
  	\`published_at\` text,
  	\`slug\` text,
  	\`category_id\` integer,
  	\`writer_id\` integer,
  	\`photographer_id\` integer,
  	\`created_by_id\` integer,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`_status\` text DEFAULT 'draft',
  	FOREIGN KEY (\`main_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`thumbnail_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`seo_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`category_id\`) REFERENCES \`categories\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`writer_id\`) REFERENCES \`members\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`photographer_id\`) REFERENCES \`members\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`created_by_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`features_main_image_idx\` ON \`features\` (\`main_image_id\`);`)
  await db.run(sql`CREATE INDEX \`features_thumbnail_idx\` ON \`features\` (\`thumbnail_id\`);`)
  await db.run(sql`CREATE INDEX \`features_seo_seo_image_idx\` ON \`features\` (\`seo_image_id\`);`)
  await db.run(sql`CREATE INDEX \`features_published_at_idx\` ON \`features\` (\`published_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`features_slug_idx\` ON \`features\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`features_category_idx\` ON \`features\` (\`category_id\`);`)
  await db.run(sql`CREATE INDEX \`features_writer_idx\` ON \`features\` (\`writer_id\`);`)
  await db.run(sql`CREATE INDEX \`features_photographer_idx\` ON \`features\` (\`photographer_id\`);`)
  await db.run(sql`CREATE INDEX \`features_created_by_idx\` ON \`features\` (\`created_by_id\`);`)
  await db.run(sql`CREATE INDEX \`features_updated_at_idx\` ON \`features\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`features_created_at_idx\` ON \`features\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`features__status_idx\` ON \`features\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`features_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`media_id\` integer,
  	\`interviews_id\` integer,
  	\`photographers_eye_id\` integer,
  	\`features_id\` integer,
  	\`tags_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`features\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`interviews_id\`) REFERENCES \`interviews\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`photographers_eye_id\`) REFERENCES \`photographers_eye\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`features_id\`) REFERENCES \`features\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`tags_id\`) REFERENCES \`tags\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`features_rels_order_idx\` ON \`features_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`features_rels_parent_idx\` ON \`features_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`features_rels_path_idx\` ON \`features_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`features_rels_media_id_idx\` ON \`features_rels\` (\`media_id\`);`)
  await db.run(sql`CREATE INDEX \`features_rels_interviews_id_idx\` ON \`features_rels\` (\`interviews_id\`);`)
  await db.run(sql`CREATE INDEX \`features_rels_photographers_eye_id_idx\` ON \`features_rels\` (\`photographers_eye_id\`);`)
  await db.run(sql`CREATE INDEX \`features_rels_features_id_idx\` ON \`features_rels\` (\`features_id\`);`)
  await db.run(sql`CREATE INDEX \`features_rels_tags_id_idx\` ON \`features_rels\` (\`tags_id\`);`)
  await db.run(sql`CREATE TABLE \`_features_v_blocks_heading\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`level\` text DEFAULT 'h2',
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_features_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_features_v_blocks_heading_order_idx\` ON \`_features_v_blocks_heading\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_blocks_heading_parent_id_idx\` ON \`_features_v_blocks_heading\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_blocks_heading_path_idx\` ON \`_features_v_blocks_heading\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_features_v_blocks_text\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`content\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_features_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_features_v_blocks_text_order_idx\` ON \`_features_v_blocks_text\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_blocks_text_parent_id_idx\` ON \`_features_v_blocks_text\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_blocks_text_path_idx\` ON \`_features_v_blocks_text\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_features_v_blocks_qa\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`question\` text,
  	\`answer\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_features_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_features_v_blocks_qa_order_idx\` ON \`_features_v_blocks_qa\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_blocks_qa_parent_id_idx\` ON \`_features_v_blocks_qa\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_blocks_qa_path_idx\` ON \`_features_v_blocks_qa\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_features_v_blocks_image\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	\`caption\` text,
  	\`size\` text DEFAULT 'normal',
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_features_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_features_v_blocks_image_order_idx\` ON \`_features_v_blocks_image\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_blocks_image_parent_id_idx\` ON \`_features_v_blocks_image\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_blocks_image_path_idx\` ON \`_features_v_blocks_image\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_blocks_image_image_idx\` ON \`_features_v_blocks_image\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`_features_v_blocks_gallery\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_features_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_features_v_blocks_gallery_order_idx\` ON \`_features_v_blocks_gallery\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_blocks_gallery_parent_id_idx\` ON \`_features_v_blocks_gallery\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_blocks_gallery_path_idx\` ON \`_features_v_blocks_gallery\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_features_v_blocks_quote\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`source\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_features_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_features_v_blocks_quote_order_idx\` ON \`_features_v_blocks_quote\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_blocks_quote_parent_id_idx\` ON \`_features_v_blocks_quote\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_blocks_quote_path_idx\` ON \`_features_v_blocks_quote\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_features_v_blocks_link\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text,
  	\`url\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_features_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_features_v_blocks_link_order_idx\` ON \`_features_v_blocks_link\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_blocks_link_parent_id_idx\` ON \`_features_v_blocks_link\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_blocks_link_path_idx\` ON \`_features_v_blocks_link\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_features_v_version_company_info_rows\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text,
  	\`value\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_features_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_features_v_version_company_info_rows_order_idx\` ON \`_features_v_version_company_info_rows\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_version_company_info_rows_parent_id_idx\` ON \`_features_v_version_company_info_rows\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_features_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_title\` text,
  	\`version_company_name\` text,
  	\`version_main_image_id\` integer,
  	\`version_thumbnail_id\` integer,
  	\`version_excerpt\` text,
  	\`version_company_info_summary\` text,
  	\`version_company_info_address\` text,
  	\`version_company_info_website\` text,
  	\`version_company_info_business\` text,
  	\`version_seo_title\` text,
  	\`version_seo_description\` text,
  	\`version_seo_image_id\` integer,
  	\`version_published_at\` text,
  	\`version_slug\` text,
  	\`version_category_id\` integer,
  	\`version_writer_id\` integer,
  	\`version_photographer_id\` integer,
  	\`version_created_by_id\` integer,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`features\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_main_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_thumbnail_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_seo_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_category_id\`) REFERENCES \`categories\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_writer_id\`) REFERENCES \`members\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_photographer_id\`) REFERENCES \`members\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_created_by_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_features_v_parent_idx\` ON \`_features_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_version_version_main_image_idx\` ON \`_features_v\` (\`version_main_image_id\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_version_version_thumbnail_idx\` ON \`_features_v\` (\`version_thumbnail_id\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_version_seo_version_seo_image_idx\` ON \`_features_v\` (\`version_seo_image_id\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_version_version_published_at_idx\` ON \`_features_v\` (\`version_published_at\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_version_version_slug_idx\` ON \`_features_v\` (\`version_slug\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_version_version_category_idx\` ON \`_features_v\` (\`version_category_id\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_version_version_writer_idx\` ON \`_features_v\` (\`version_writer_id\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_version_version_photographer_idx\` ON \`_features_v\` (\`version_photographer_id\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_version_version_created_by_idx\` ON \`_features_v\` (\`version_created_by_id\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_version_version_updated_at_idx\` ON \`_features_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_version_version_created_at_idx\` ON \`_features_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_version_version__status_idx\` ON \`_features_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_created_at_idx\` ON \`_features_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_updated_at_idx\` ON \`_features_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_latest_idx\` ON \`_features_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE \`_features_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`media_id\` integer,
  	\`interviews_id\` integer,
  	\`photographers_eye_id\` integer,
  	\`features_id\` integer,
  	\`tags_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_features_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`interviews_id\`) REFERENCES \`interviews\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`photographers_eye_id\`) REFERENCES \`photographers_eye\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`features_id\`) REFERENCES \`features\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`tags_id\`) REFERENCES \`tags\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_features_v_rels_order_idx\` ON \`_features_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_rels_parent_idx\` ON \`_features_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_rels_path_idx\` ON \`_features_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_rels_media_id_idx\` ON \`_features_v_rels\` (\`media_id\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_rels_interviews_id_idx\` ON \`_features_v_rels\` (\`interviews_id\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_rels_photographers_eye_id_idx\` ON \`_features_v_rels\` (\`photographers_eye_id\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_rels_features_id_idx\` ON \`_features_v_rels\` (\`features_id\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_rels_tags_id_idx\` ON \`_features_v_rels\` (\`tags_id\`);`)
  await db.run(sql`CREATE TABLE \`media\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`alt\` text NOT NULL,
  	\`caption\` text,
  	\`credit\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`url\` text,
  	\`thumbnail_u_r_l\` text,
  	\`filename\` text,
  	\`mime_type\` text,
  	\`filesize\` numeric,
  	\`width\` numeric,
  	\`height\` numeric,
  	\`focal_x\` numeric,
  	\`focal_y\` numeric,
  	\`sizes_thumbnail_url\` text,
  	\`sizes_thumbnail_width\` numeric,
  	\`sizes_thumbnail_height\` numeric,
  	\`sizes_thumbnail_mime_type\` text,
  	\`sizes_thumbnail_filesize\` numeric,
  	\`sizes_thumbnail_filename\` text,
  	\`sizes_og_url\` text,
  	\`sizes_og_width\` numeric,
  	\`sizes_og_height\` numeric,
  	\`sizes_og_mime_type\` text,
  	\`sizes_og_filesize\` numeric,
  	\`sizes_og_filename\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`media_updated_at_idx\` ON \`media\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`media_created_at_idx\` ON \`media\` (\`created_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`media_filename_idx\` ON \`media\` (\`filename\`);`)
  await db.run(sql`CREATE INDEX \`media_sizes_thumbnail_sizes_thumbnail_filename_idx\` ON \`media\` (\`sizes_thumbnail_filename\`);`)
  await db.run(sql`CREATE INDEX \`media_sizes_og_sizes_og_filename_idx\` ON \`media\` (\`sizes_og_filename\`);`)
  await db.run(sql`CREATE TABLE \`categories\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text NOT NULL,
  	\`name_ja\` text,
  	\`slug\` text NOT NULL,
  	\`order\` numeric DEFAULT 10,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`categories_slug_idx\` ON \`categories\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`categories_updated_at_idx\` ON \`categories\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`categories_created_at_idx\` ON \`categories\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`tags\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`tags_name_idx\` ON \`tags\` (\`name\`);`)
  await db.run(sql`CREATE INDEX \`tags_updated_at_idx\` ON \`tags\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`tags_created_at_idx\` ON \`tags\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`members\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text NOT NULL,
  	\`name_en\` text,
  	\`role\` text NOT NULL,
  	\`photo_id\` integer,
  	\`bio\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`photo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`members_photo_idx\` ON \`members\` (\`photo_id\`);`)
  await db.run(sql`CREATE INDEX \`members_updated_at_idx\` ON \`members\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`members_created_at_idx\` ON \`members\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`inquiries\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`handled\` integer DEFAULT false,
  	\`type\` text,
  	\`name\` text,
  	\`organization\` text,
  	\`email\` text,
  	\`phone\` text,
  	\`message\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`inquiries_updated_at_idx\` ON \`inquiries\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`inquiries_created_at_idx\` ON \`inquiries\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`view_counts\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`key\` text NOT NULL,
  	\`day\` text NOT NULL,
  	\`collection_slug\` text NOT NULL,
  	\`doc_id\` numeric NOT NULL,
  	\`article_title\` text,
  	\`count\` numeric DEFAULT 0 NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`view_counts_key_idx\` ON \`view_counts\` (\`key\`);`)
  await db.run(sql`CREATE INDEX \`view_counts_day_idx\` ON \`view_counts\` (\`day\`);`)
  await db.run(sql`CREATE INDEX \`view_counts_collection_slug_idx\` ON \`view_counts\` (\`collection_slug\`);`)
  await db.run(sql`CREATE TABLE \`users_sessions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`created_at\` text,
  	\`expires_at\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`users_sessions_order_idx\` ON \`users_sessions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`users_sessions_parent_id_idx\` ON \`users_sessions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`users\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text NOT NULL,
  	\`role\` text DEFAULT 'writer' NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`email\` text NOT NULL,
  	\`reset_password_token\` text,
  	\`reset_password_expiration\` text,
  	\`salt\` text,
  	\`hash\` text,
  	\`reset_password_requested_at\` text,
  	\`login_attempts\` numeric DEFAULT 0,
  	\`lock_until\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`users_updated_at_idx\` ON \`users\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`users_created_at_idx\` ON \`users\` (\`created_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`users_email_idx\` ON \`users\` (\`email\`);`)
  await db.run(sql`CREATE TABLE \`payload_kv\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`key\` text NOT NULL,
  	\`data\` text NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`payload_kv_key_idx\` ON \`payload_kv\` (\`key\`);`)
  await db.run(sql`CREATE TABLE \`payload_locked_documents\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`global_slug\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_global_slug_idx\` ON \`payload_locked_documents\` (\`global_slug\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_updated_at_idx\` ON \`payload_locked_documents\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_created_at_idx\` ON \`payload_locked_documents\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`payload_locked_documents_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`interviews_id\` integer,
  	\`photographers_eye_id\` integer,
  	\`features_id\` integer,
  	\`media_id\` integer,
  	\`categories_id\` integer,
  	\`tags_id\` integer,
  	\`members_id\` integer,
  	\`inquiries_id\` integer,
  	\`view_counts_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_locked_documents\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`interviews_id\`) REFERENCES \`interviews\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`photographers_eye_id\`) REFERENCES \`photographers_eye\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`features_id\`) REFERENCES \`features\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`categories_id\`) REFERENCES \`categories\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`tags_id\`) REFERENCES \`tags\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`members_id\`) REFERENCES \`members\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`inquiries_id\`) REFERENCES \`inquiries\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`view_counts_id\`) REFERENCES \`view_counts\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_order_idx\` ON \`payload_locked_documents_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_parent_idx\` ON \`payload_locked_documents_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_path_idx\` ON \`payload_locked_documents_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_interviews_id_idx\` ON \`payload_locked_documents_rels\` (\`interviews_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_photographers_eye_id_idx\` ON \`payload_locked_documents_rels\` (\`photographers_eye_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_features_id_idx\` ON \`payload_locked_documents_rels\` (\`features_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_media_id_idx\` ON \`payload_locked_documents_rels\` (\`media_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_categories_id_idx\` ON \`payload_locked_documents_rels\` (\`categories_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_tags_id_idx\` ON \`payload_locked_documents_rels\` (\`tags_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_members_id_idx\` ON \`payload_locked_documents_rels\` (\`members_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_inquiries_id_idx\` ON \`payload_locked_documents_rels\` (\`inquiries_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_view_counts_id_idx\` ON \`payload_locked_documents_rels\` (\`view_counts_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_users_id_idx\` ON \`payload_locked_documents_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`payload_preferences\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`key\` text,
  	\`value\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_preferences_key_idx\` ON \`payload_preferences\` (\`key\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_updated_at_idx\` ON \`payload_preferences\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_created_at_idx\` ON \`payload_preferences\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`payload_preferences_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_preferences\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_order_idx\` ON \`payload_preferences_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_parent_idx\` ON \`payload_preferences_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_path_idx\` ON \`payload_preferences_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_users_id_idx\` ON \`payload_preferences_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`payload_migrations\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`batch\` numeric,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_migrations_updated_at_idx\` ON \`payload_migrations\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_migrations_created_at_idx\` ON \`payload_migrations\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`home\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`main_id\` integer,
  	\`show_popular\` integer DEFAULT true,
  	\`show_recommended\` integer DEFAULT true,
  	\`show_feature\` integer DEFAULT true,
  	\`show_eye\` integer DEFAULT true,
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`main_id\`) REFERENCES \`interviews\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`home_main_idx\` ON \`home\` (\`main_id\`);`)
  await db.run(sql`CREATE TABLE \`home_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`interviews_id\` integer,
  	\`features_id\` integer,
  	\`photographers_eye_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`home\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`interviews_id\`) REFERENCES \`interviews\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`features_id\`) REFERENCES \`features\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`photographers_eye_id\`) REFERENCES \`photographers_eye\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`home_rels_order_idx\` ON \`home_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`home_rels_parent_idx\` ON \`home_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`home_rels_path_idx\` ON \`home_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`home_rels_interviews_id_idx\` ON \`home_rels\` (\`interviews_id\`);`)
  await db.run(sql`CREATE INDEX \`home_rels_features_id_idx\` ON \`home_rels\` (\`features_id\`);`)
  await db.run(sql`CREATE INDEX \`home_rels_photographers_eye_id_idx\` ON \`home_rels\` (\`photographers_eye_id\`);`)
  await db.run(sql`CREATE TABLE \`about_sections\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`heading\` text NOT NULL,
  	\`body\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`about\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`about_sections_order_idx\` ON \`about_sections\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`about_sections_parent_id_idx\` ON \`about_sections\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`about\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	\`statement\` text,
  	\`lead\` text,
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`about_image_idx\` ON \`about\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`about_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`members_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`about\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`members_id\`) REFERENCES \`members\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`about_rels_order_idx\` ON \`about_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`about_rels_parent_idx\` ON \`about_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`about_rels_path_idx\` ON \`about_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`about_rels_members_id_idx\` ON \`about_rels\` (\`members_id\`);`)
  await db.run(sql`CREATE TABLE \`interview_request_sections\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`heading\` text NOT NULL,
  	\`body\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`interview_request\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`interview_request_sections_order_idx\` ON \`interview_request_sections\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`interview_request_sections_parent_id_idx\` ON \`interview_request_sections\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`interview_request\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`lead\` text,
  	\`image_id\` integer,
  	\`button_label\` text NOT NULL,
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`interview_request_image_idx\` ON \`interview_request\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`shooting_request_sections\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`heading\` text NOT NULL,
  	\`body\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`shooting_request\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`shooting_request_sections_order_idx\` ON \`shooting_request_sections\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`shooting_request_sections_parent_id_idx\` ON \`shooting_request_sections\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`shooting_request\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`lead\` text,
  	\`image_id\` integer,
  	\`button_label\` text NOT NULL,
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`shooting_request_image_idx\` ON \`shooting_request\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`sponsorship_sections\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`heading\` text NOT NULL,
  	\`body\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`sponsorship\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`sponsorship_sections_order_idx\` ON \`sponsorship_sections\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`sponsorship_sections_parent_id_idx\` ON \`sponsorship_sections\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`sponsorship\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`lead\` text,
  	\`image_id\` integer,
  	\`button_label\` text NOT NULL,
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`sponsorship_image_idx\` ON \`sponsorship\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`privacy_sections\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`heading\` text NOT NULL,
  	\`body\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`privacy\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`privacy_sections_order_idx\` ON \`privacy_sections\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`privacy_sections_parent_id_idx\` ON \`privacy_sections\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`privacy\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`lead\` text,
  	\`enacted_at\` text,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE TABLE \`company_rows\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`value\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`company\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`company_rows_order_idx\` ON \`company_rows\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`company_rows_parent_id_idx\` ON \`company_rows\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`company\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE TABLE \`site_settings_sns\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`platform\` text NOT NULL,
  	\`url\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`site_settings_sns_order_idx\` ON \`site_settings_sns\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_sns_parent_id_idx\` ON \`site_settings_sns\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`site_settings\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`description\` text DEFAULT '人物へのインタビューと写真を通じて、価値観、人生観、これまでの歩みを掘り下げるWebメディア。' NOT NULL,
  	\`tagline\` text,
  	\`og_image_id\` integer,
  	\`popular_days\` numeric DEFAULT 30 NOT NULL,
  	\`show_search\` integer DEFAULT true,
  	\`ga_id\` text,
  	\`search_console\` text,
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`og_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`site_settings_og_image_idx\` ON \`site_settings\` (\`og_image_id\`);`)
  await db.run(sql`CREATE TABLE \`contact_settings\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`notify_to\` text,
  	\`store\` integer DEFAULT false,
  	\`reply_subject\` text DEFAULT '【L’ombre】お問い合わせありがとうございます' NOT NULL,
  	\`reply_body\` text DEFAULT '{name} 様
  
  この度はL’ombreへお問い合わせいただき、誠にありがとうございます。
  以下の内容で受け付けいたしました。担当者より折り返しご連絡いたします。
  
  {content}
  
  ※本メールは自動送信です。お心当たりのない場合は、お手数ですが破棄してください。
  
  L’ombre 編集部' NOT NULL,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`interviews_blocks_heading\`;`)
  await db.run(sql`DROP TABLE \`interviews_blocks_text\`;`)
  await db.run(sql`DROP TABLE \`interviews_blocks_qa\`;`)
  await db.run(sql`DROP TABLE \`interviews_blocks_image\`;`)
  await db.run(sql`DROP TABLE \`interviews_blocks_gallery\`;`)
  await db.run(sql`DROP TABLE \`interviews_blocks_quote\`;`)
  await db.run(sql`DROP TABLE \`interviews_blocks_link\`;`)
  await db.run(sql`DROP TABLE \`interviews\`;`)
  await db.run(sql`DROP TABLE \`interviews_rels\`;`)
  await db.run(sql`DROP TABLE \`_interviews_v_blocks_heading\`;`)
  await db.run(sql`DROP TABLE \`_interviews_v_blocks_text\`;`)
  await db.run(sql`DROP TABLE \`_interviews_v_blocks_qa\`;`)
  await db.run(sql`DROP TABLE \`_interviews_v_blocks_image\`;`)
  await db.run(sql`DROP TABLE \`_interviews_v_blocks_gallery\`;`)
  await db.run(sql`DROP TABLE \`_interviews_v_blocks_quote\`;`)
  await db.run(sql`DROP TABLE \`_interviews_v_blocks_link\`;`)
  await db.run(sql`DROP TABLE \`_interviews_v\`;`)
  await db.run(sql`DROP TABLE \`_interviews_v_rels\`;`)
  await db.run(sql`DROP TABLE \`photographers_eye_blocks_heading\`;`)
  await db.run(sql`DROP TABLE \`photographers_eye_blocks_text\`;`)
  await db.run(sql`DROP TABLE \`photographers_eye_blocks_qa\`;`)
  await db.run(sql`DROP TABLE \`photographers_eye_blocks_image\`;`)
  await db.run(sql`DROP TABLE \`photographers_eye_blocks_gallery\`;`)
  await db.run(sql`DROP TABLE \`photographers_eye_blocks_quote\`;`)
  await db.run(sql`DROP TABLE \`photographers_eye_blocks_link\`;`)
  await db.run(sql`DROP TABLE \`photographers_eye_photos\`;`)
  await db.run(sql`DROP TABLE \`photographers_eye\`;`)
  await db.run(sql`DROP TABLE \`photographers_eye_rels\`;`)
  await db.run(sql`DROP TABLE \`_photographers_eye_v_blocks_heading\`;`)
  await db.run(sql`DROP TABLE \`_photographers_eye_v_blocks_text\`;`)
  await db.run(sql`DROP TABLE \`_photographers_eye_v_blocks_qa\`;`)
  await db.run(sql`DROP TABLE \`_photographers_eye_v_blocks_image\`;`)
  await db.run(sql`DROP TABLE \`_photographers_eye_v_blocks_gallery\`;`)
  await db.run(sql`DROP TABLE \`_photographers_eye_v_blocks_quote\`;`)
  await db.run(sql`DROP TABLE \`_photographers_eye_v_blocks_link\`;`)
  await db.run(sql`DROP TABLE \`_photographers_eye_v_version_photos\`;`)
  await db.run(sql`DROP TABLE \`_photographers_eye_v\`;`)
  await db.run(sql`DROP TABLE \`_photographers_eye_v_rels\`;`)
  await db.run(sql`DROP TABLE \`features_blocks_heading\`;`)
  await db.run(sql`DROP TABLE \`features_blocks_text\`;`)
  await db.run(sql`DROP TABLE \`features_blocks_qa\`;`)
  await db.run(sql`DROP TABLE \`features_blocks_image\`;`)
  await db.run(sql`DROP TABLE \`features_blocks_gallery\`;`)
  await db.run(sql`DROP TABLE \`features_blocks_quote\`;`)
  await db.run(sql`DROP TABLE \`features_blocks_link\`;`)
  await db.run(sql`DROP TABLE \`features_company_info_rows\`;`)
  await db.run(sql`DROP TABLE \`features\`;`)
  await db.run(sql`DROP TABLE \`features_rels\`;`)
  await db.run(sql`DROP TABLE \`_features_v_blocks_heading\`;`)
  await db.run(sql`DROP TABLE \`_features_v_blocks_text\`;`)
  await db.run(sql`DROP TABLE \`_features_v_blocks_qa\`;`)
  await db.run(sql`DROP TABLE \`_features_v_blocks_image\`;`)
  await db.run(sql`DROP TABLE \`_features_v_blocks_gallery\`;`)
  await db.run(sql`DROP TABLE \`_features_v_blocks_quote\`;`)
  await db.run(sql`DROP TABLE \`_features_v_blocks_link\`;`)
  await db.run(sql`DROP TABLE \`_features_v_version_company_info_rows\`;`)
  await db.run(sql`DROP TABLE \`_features_v\`;`)
  await db.run(sql`DROP TABLE \`_features_v_rels\`;`)
  await db.run(sql`DROP TABLE \`media\`;`)
  await db.run(sql`DROP TABLE \`categories\`;`)
  await db.run(sql`DROP TABLE \`tags\`;`)
  await db.run(sql`DROP TABLE \`members\`;`)
  await db.run(sql`DROP TABLE \`inquiries\`;`)
  await db.run(sql`DROP TABLE \`view_counts\`;`)
  await db.run(sql`DROP TABLE \`users_sessions\`;`)
  await db.run(sql`DROP TABLE \`users\`;`)
  await db.run(sql`DROP TABLE \`payload_kv\`;`)
  await db.run(sql`DROP TABLE \`payload_locked_documents\`;`)
  await db.run(sql`DROP TABLE \`payload_locked_documents_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_preferences\`;`)
  await db.run(sql`DROP TABLE \`payload_preferences_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_migrations\`;`)
  await db.run(sql`DROP TABLE \`home\`;`)
  await db.run(sql`DROP TABLE \`home_rels\`;`)
  await db.run(sql`DROP TABLE \`about_sections\`;`)
  await db.run(sql`DROP TABLE \`about\`;`)
  await db.run(sql`DROP TABLE \`about_rels\`;`)
  await db.run(sql`DROP TABLE \`interview_request_sections\`;`)
  await db.run(sql`DROP TABLE \`interview_request\`;`)
  await db.run(sql`DROP TABLE \`shooting_request_sections\`;`)
  await db.run(sql`DROP TABLE \`shooting_request\`;`)
  await db.run(sql`DROP TABLE \`sponsorship_sections\`;`)
  await db.run(sql`DROP TABLE \`sponsorship\`;`)
  await db.run(sql`DROP TABLE \`privacy_sections\`;`)
  await db.run(sql`DROP TABLE \`privacy\`;`)
  await db.run(sql`DROP TABLE \`company_rows\`;`)
  await db.run(sql`DROP TABLE \`company\`;`)
  await db.run(sql`DROP TABLE \`site_settings_sns\`;`)
  await db.run(sql`DROP TABLE \`site_settings\`;`)
  await db.run(sql`DROP TABLE \`contact_settings\`;`)
}
