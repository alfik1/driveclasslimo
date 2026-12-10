import pg from "pg";
import { config } from "./config.js";

export const pool = new pg.Pool({ connectionString: config.databaseUrl });

const schema = `
CREATE TABLE IF NOT EXISTS blog_posts (
  id           SERIAL PRIMARY KEY,
  lang         TEXT NOT NULL DEFAULT 'en' CHECK (lang IN ('en', 'ar')),
  slug         TEXT NOT NULL,
  title        TEXT NOT NULL,
  excerpt      TEXT NOT NULL DEFAULT '',
  content      TEXT NOT NULL,
  image        TEXT,
  status       TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published')),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  published_at TIMESTAMPTZ,
  UNIQUE (lang, slug)
);

CREATE TABLE IF NOT EXISTS blog_settings (
  lang         TEXT PRIMARY KEY CHECK (lang IN ('en', 'ar')),
  header_title TEXT NOT NULL,
  header_text  TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS vehicles (
  id         SERIAL PRIMARY KEY,
  name_en    TEXT NOT NULL,
  name_ar    TEXT NOT NULL DEFAULT '',
  text_en    TEXT NOT NULL DEFAULT '',
  text_ar    TEXT NOT NULL DEFAULT '',
  passengers INTEGER NOT NULL DEFAULT 3 CHECK (passengers BETWEEN 1 AND 60),
  bags       INTEGER NOT NULL DEFAULT 2 CHECK (bags BETWEEN 0 AND 60),
  sort_order INTEGER NOT NULL DEFAULT 0,
  active     BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS vehicle_photos (
  id         SERIAL PRIMARY KEY,
  vehicle_id INTEGER NOT NULL REFERENCES vehicles (id) ON DELETE CASCADE,
  path       TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

INSERT INTO blog_settings (lang, header_title, header_text) VALUES
  ('en', 'Chauffeur Journal', 'Travel guides, news and tips from Drive Class Limo.'),
  ('ar', 'مدونة الليموزين', 'أدلة السفر والأخبار والنصائح من درايف كلاس ليمو.')
ON CONFLICT (lang) DO NOTHING;
`;

/** Creates the tables the first time the API starts. Safe to run again. */
export async function prepareDatabase() {
  await pool.query(schema);
}
