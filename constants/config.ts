export const Config = {
  DB_NAME: 'bookshelf.db',
  OPEN_LIBRARY_API: 'https://openlibrary.org',
  ITEMS_PER_PAGE: 20,
  SYNC_MAX_ATTEMPTS: 3,
  SYNC_BACKOFF_BASE_MS: 1000,
  SYNC_BACKOFF_MAX_MS: 60000,
} as const;
