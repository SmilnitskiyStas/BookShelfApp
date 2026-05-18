import { useCallback, useEffect, useState } from 'react';
import { Book, BookStatus } from '@/types/database';
import * as BooksDB from '@/lib/db/books';

export function useBooks(status?: BookStatus) {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await BooksDB.getAllBooks(status);
      setBooks(data);
    } catch (e) {
      setError('Не вдалося завантажити книги');
    } finally {
      setLoading(false);
    }
  }, [status]);

  useEffect(() => {
    load();
  }, [load]);

  return { books, loading, error, refresh: load };
}

export function useBook(id: string) {
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await BooksDB.getBookById(id);
      setBook(data);
    } catch {
      setError('Не вдалося завантажити книгу');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  return { book, loading, error, refresh: load };
}

export function useBookSearch(query: string) {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setBooks([]);
      return;
    }
    const timer = setTimeout(async () => {
      setLoading(true);
      const results = await BooksDB.searchBooks(query);
      setBooks(results);
      setLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  return { books, loading };
}
