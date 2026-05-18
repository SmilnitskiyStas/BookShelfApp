import { useCallback, useEffect, useState } from 'react';
import { Quote } from '@/types/database';
import * as QuotesDB from '@/lib/db/quotes';

export function useQuotes(options?: {
  bookId?: string;
  tag?: string;
  search?: string;
  favorite?: boolean;
}) {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      let data: Quote[];
      if (options?.bookId) {
        data = await QuotesDB.getQuotesByBook(options.bookId);
      } else {
        data = await QuotesDB.getAllQuotes({
          tag: options?.tag,
          search: options?.search,
          favorite: options?.favorite,
        });
      }
      setQuotes(data);
    } catch {
      setError('Не вдалося завантажити цитати');
    } finally {
      setLoading(false);
    }
  }, [options?.bookId, options?.tag, options?.search, options?.favorite]);

  useEffect(() => {
    load();
  }, [load]);

  return { quotes, loading, error, refresh: load };
}
