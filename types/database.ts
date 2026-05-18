export type BookStatus = 'want_to_read' | 'reading' | 'finished' | 'paused';

export type Book = {
  id: string;
  supabase_id?: string;
  title: string;
  author: string;
  cover_url?: string;
  total_pages?: number;
  current_page: number;
  status: BookStatus;
  genre?: string;
  isbn?: string;
  purchase_price?: number;
  purchase_date?: string;
  started_at?: string;
  finished_at?: string;
  created_at: string;
  updated_at: string;
  is_synced: number;
};

export type Quote = {
  id: string;
  supabase_id?: string;
  book_id: string;
  text: string;
  page_number?: number;
  tags?: string;
  is_favorite: number;
  created_at: string;
  is_synced: number;
};

export type ReadingSession = {
  id: string;
  book_id: string;
  pages_read: number;
  duration_minutes?: number;
  session_date: string;
  notes?: string;
  is_synced: number;
};

export type SyncOperation = 'insert' | 'update' | 'delete';

export type SyncQueueItem = {
  id: string;
  operation: SyncOperation;
  table_name: string;
  record_id: string;
  payload?: string;
  created_at: string;
  attempts: number;
};

export type QuoteTag =
  | 'мотивація'
  | 'філософія'
  | 'гумор'
  | 'важливе'
  | 'думки'
  | 'інше';
