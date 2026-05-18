import 'react-native-get-random-values';
import { v4 as uuidv4 } from 'uuid';

export function generateId(): string {
  return uuidv4();
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('uk-UA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function formatShortDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('uk-UA', {
    day: 'numeric',
    month: 'short',
  });
}

export function calcReadingProgress(current: number, total?: number): number {
  if (!total || total === 0) return 0;
  return Math.min(Math.round((current / total) * 100), 100);
}

export function estimateFinishDate(
  currentPage: number,
  totalPages: number,
  avgPagesPerDay: number
): string | null {
  if (!totalPages || avgPagesPerDay <= 0) return null;
  const remaining = totalPages - currentPage;
  const daysLeft = Math.ceil(remaining / avgPagesPerDay);
  const finish = new Date();
  finish.setDate(finish.getDate() + daysLeft);
  return formatDate(finish.toISOString());
}

export function tagsFromString(tags?: string): string[] {
  if (!tags) return [];
  try {
    return JSON.parse(tags) as string[];
  } catch {
    return [];
  }
}

export function tagsToString(tags: string[]): string {
  return JSON.stringify(tags);
}

export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '…';
}
