import { getDatabase } from './schema';
import { Book, BookStatus } from '@/types/database';
import { generateId } from '@/lib/utils';

export async function getAllBooks(status?: BookStatus): Promise<Book[]> {
  const db = getDatabase();
  if (status) {
    return db.getAllAsync<Book>(
      'SELECT * FROM books WHERE status = ? ORDER BY updated_at DESC',
      [status]
    );
  }
  return db.getAllAsync<Book>(
    'SELECT * FROM books ORDER BY updated_at DESC'
  );
}

export async function getBookById(id: string): Promise<Book | null> {
  const db = getDatabase();
  return db.getFirstAsync<Book>('SELECT * FROM books WHERE id = ?', [id]);
}

export async function insertBook(
  data: Omit<Book, 'id' | 'created_at' | 'updated_at' | 'is_synced' | 'current_page'>
): Promise<Book> {
  const db = getDatabase();
  const now = new Date().toISOString();
  const id = generateId();

  await db.runAsync(
    `INSERT INTO books (id, supabase_id, title, author, cover_url, total_pages,
      current_page, status, genre, isbn, purchase_price, purchase_date,
      started_at, finished_at, created_at, updated_at, is_synced)
     VALUES (?, ?, ?, ?, ?, ?, 0, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)`,
    [
      id,
      data.supabase_id ?? null,
      data.title,
      data.author,
      data.cover_url ?? null,
      data.total_pages ?? null,
      data.status,
      data.genre ?? null,
      data.isbn ?? null,
      data.purchase_price ?? null,
      data.purchase_date ?? null,
      data.started_at ?? null,
      data.finished_at ?? null,
      now,
      now,
    ]
  );

  return { ...data, id, current_page: 0, created_at: now, updated_at: now, is_synced: 0 };
}

export async function updateBook(
  id: string,
  data: Partial<Omit<Book, 'id' | 'created_at'>>
): Promise<void> {
  const db = getDatabase();
  const now = new Date().toISOString();
  const fields = { ...data, updated_at: now, is_synced: 0 };

  const setClauses = Object.keys(fields)
    .map((k) => `${k} = ?`)
    .join(', ');
  const values = [...Object.values(fields), id];

  await db.runAsync(`UPDATE books SET ${setClauses} WHERE id = ?`, values);
}

export async function deleteBook(id: string): Promise<void> {
  const db = getDatabase();
  await db.runAsync('DELETE FROM books WHERE id = ?', [id]);
}

export async function updateCurrentPage(
  id: string,
  currentPage: number
): Promise<void> {
  const db = getDatabase();
  const now = new Date().toISOString();
  const book = await getBookById(id);

  let status = book?.status ?? 'reading';
  let finishedAt: string | null = book?.finished_at ?? null;
  let startedAt: string | null = book?.started_at ?? null;

  if (currentPage > 0 && status === 'want_to_read') {
    status = 'reading';
    startedAt = now;
  }
  if (book?.total_pages && currentPage >= book.total_pages) {
    status = 'finished';
    finishedAt = now;
  }

  await db.runAsync(
    `UPDATE books SET current_page = ?, status = ?, started_at = ?, finished_at = ?,
     updated_at = ?, is_synced = 0 WHERE id = ?`,
    [currentPage, status, startedAt, finishedAt, now, id]
  );
}

export async function searchBooks(query: string): Promise<Book[]> {
  const db = getDatabase();
  const q = `%${query}%`;
  return db.getAllAsync<Book>(
    'SELECT * FROM books WHERE title LIKE ? OR author LIKE ? ORDER BY updated_at DESC',
    [q, q]
  );
}

export async function getBookStats(): Promise<{
  total: number;
  reading: number;
  finished: number;
  want_to_read: number;
  paused: number;
}> {
  const db = getDatabase();
  const rows = await db.getAllAsync<{ status: BookStatus; count: number }>(
    'SELECT status, COUNT(*) as count FROM books GROUP BY status'
  );
  const stats = { total: 0, reading: 0, finished: 0, want_to_read: 0, paused: 0 };
  for (const row of rows) {
    stats[row.status] = row.count;
    stats.total += row.count;
  }
  return stats;
}
