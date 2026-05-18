import * as SQLite from 'expo-sqlite';
import { Config } from '@/constants/config';

let db: SQLite.SQLiteDatabase | null = null;

export function getDatabase(): SQLite.SQLiteDatabase {
  if (!db) {
    db = SQLite.openDatabaseSync(Config.DB_NAME);
  }
  return db;
}

export async function initDatabase(): Promise<void> {
  const database = getDatabase();

  await database.execAsync(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS books (
      id TEXT PRIMARY KEY,
      supabase_id TEXT,
      title TEXT NOT NULL,
      author TEXT NOT NULL,
      cover_url TEXT,
      total_pages INTEGER,
      current_page INTEGER DEFAULT 0,
      status TEXT CHECK(status IN ('want_to_read','reading','finished','paused')) DEFAULT 'want_to_read',
      genre TEXT,
      isbn TEXT,
      purchase_price REAL,
      purchase_date TEXT,
      started_at TEXT,
      finished_at TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
      is_synced INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS quotes (
      id TEXT PRIMARY KEY,
      supabase_id TEXT,
      book_id TEXT NOT NULL REFERENCES books(id) ON DELETE CASCADE,
      text TEXT NOT NULL,
      page_number INTEGER,
      tags TEXT,
      is_favorite INTEGER DEFAULT 0,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      is_synced INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS reading_sessions (
      id TEXT PRIMARY KEY,
      book_id TEXT NOT NULL REFERENCES books(id) ON DELETE CASCADE,
      pages_read INTEGER NOT NULL,
      duration_minutes INTEGER,
      session_date TEXT NOT NULL,
      notes TEXT,
      is_synced INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS sync_queue (
      id TEXT PRIMARY KEY,
      operation TEXT CHECK(operation IN ('insert','update','delete')),
      table_name TEXT NOT NULL,
      record_id TEXT NOT NULL,
      payload TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      attempts INTEGER DEFAULT 0
    );
  `);
}
