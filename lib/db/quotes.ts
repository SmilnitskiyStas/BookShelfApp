import { getDatabase } from './schema';
import { Quote } from '@/types/database';
import { generateId } from '@/lib/utils';

export async function getQuotesByBook(bookId: string): Promise<Quote[]> {
  const db = getDatabase();
  return db.getAllAsync<Quote>(
    'SELECT * FROM quotes WHERE book_id = ? ORDER BY created_at DESC',
    [bookId]
  );
}

export async function getAllQuotes(options?: {
  tag?: string;
  search?: string;
  favorite?: boolean;
}): Promise<Quote[]> {
  const db = getDatabase();
  let query = 'SELECT * FROM quotes WHERE 1=1';
  const params: (string | number)[] = [];

  if (options?.tag) {
    query += ' AND tags LIKE ?';
    params.push(`%${options.tag}%`);
  }
  if (options?.search) {
    query += ' AND text LIKE ?';
    params.push(`%${options.search}%`);
  }
  if (options?.favorite) {
    query += ' AND is_favorite = 1';
  }

  query += ' ORDER BY created_at DESC';
  return db.getAllAsync<Quote>(query, params);
}

export async function insertQuote(
  data: Omit<Quote, 'id' | 'created_at' | 'is_synced' | 'is_favorite'>
): Promise<Quote> {
  const db = getDatabase();
  const now = new Date().toISOString();
  const id = generateId();

  await db.runAsync(
    `INSERT INTO quotes (id, supabase_id, book_id, text, page_number, tags, is_favorite, created_at, is_synced)
     VALUES (?, ?, ?, ?, ?, ?, 0, ?, 0)`,
    [
      id,
      data.supabase_id ?? null,
      data.book_id,
      data.text,
      data.page_number ?? null,
      data.tags ?? null,
      now,
    ]
  );

  return { ...data, id, is_favorite: 0, created_at: now, is_synced: 0 };
}

export async function updateQuote(
  id: string,
  data: Partial<Omit<Quote, 'id' | 'created_at'>>
): Promise<void> {
  const db = getDatabase();
  const fields = { ...data, is_synced: 0 };
  const setClauses = Object.keys(fields).map((k) => `${k} = ?`).join(', ');
  await db.runAsync(`UPDATE quotes SET ${setClauses} WHERE id = ?`, [
    ...Object.values(fields),
    id,
  ]);
}

export async function toggleFavorite(id: string): Promise<void> {
  const db = getDatabase();
  await db.runAsync(
    'UPDATE quotes SET is_favorite = CASE WHEN is_favorite = 1 THEN 0 ELSE 1 END, is_synced = 0 WHERE id = ?',
    [id]
  );
}

export async function deleteQuote(id: string): Promise<void> {
  const db = getDatabase();
  await db.runAsync('DELETE FROM quotes WHERE id = ?', [id]);
}

export async function getQuotesCount(): Promise<number> {
  const db = getDatabase();
  const row = await db.getFirstAsync<{ count: number }>(
    'SELECT COUNT(*) as count FROM quotes'
  );
  return row?.count ?? 0;
}
