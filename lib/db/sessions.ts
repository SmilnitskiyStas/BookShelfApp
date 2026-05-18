import { getDatabase } from './schema';
import { ReadingSession } from '@/types/database';
import { generateId } from '@/lib/utils';

export async function getSessionsByBook(bookId: string): Promise<ReadingSession[]> {
  const db = getDatabase();
  return db.getAllAsync<ReadingSession>(
    'SELECT * FROM reading_sessions WHERE book_id = ? ORDER BY session_date DESC',
    [bookId]
  );
}

export async function insertSession(
  data: Omit<ReadingSession, 'id' | 'is_synced'>
): Promise<ReadingSession> {
  const db = getDatabase();
  const id = generateId();

  await db.runAsync(
    `INSERT INTO reading_sessions (id, book_id, pages_read, duration_minutes, session_date, notes, is_synced)
     VALUES (?, ?, ?, ?, ?, ?, 0)`,
    [
      id,
      data.book_id,
      data.pages_read,
      data.duration_minutes ?? null,
      data.session_date,
      data.notes ?? null,
    ]
  );

  return { ...data, id, is_synced: 0 };
}

export async function getPagesReadByDay(days: number = 30): Promise<
  { date: string; pages: number }[]
> {
  const db = getDatabase();
  return db.getAllAsync<{ date: string; pages: number }>(
    `SELECT session_date as date, SUM(pages_read) as pages
     FROM reading_sessions
     WHERE session_date >= date('now', ?)
     GROUP BY session_date
     ORDER BY session_date ASC`,
    [`-${days} days`]
  );
}

export async function getTotalPagesRead(): Promise<number> {
  const db = getDatabase();
  const row = await db.getFirstAsync<{ total: number }>(
    'SELECT COALESCE(SUM(pages_read), 0) as total FROM reading_sessions'
  );
  return row?.total ?? 0;
}

export async function getCurrentStreak(): Promise<number> {
  const db = getDatabase();
  const rows = await db.getAllAsync<{ date: string }>(
    `SELECT DISTINCT session_date as date FROM reading_sessions ORDER BY session_date DESC`
  );
  if (rows.length === 0) return 0;

  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < rows.length; i++) {
    const expected = new Date(today);
    expected.setDate(today.getDate() - i);
    const rowDate = new Date(rows[i].date);
    rowDate.setHours(0, 0, 0, 0);
    if (expected.getTime() === rowDate.getTime()) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}
