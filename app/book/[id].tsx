import React, { useState } from 'react';
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, BookOpen, Edit2, Plus, Trash2 } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { LoadingSpinner } from '@/components/shared/LoadingSpinner';
import { EmptyState } from '@/components/shared/EmptyState';
import { QuoteCard } from '@/components/quotes/QuoteCard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useBook } from '@/hooks/useBooks';
import { useQuotes } from '@/hooks/useQuotes';
import { updateCurrentPage, deleteBook } from '@/lib/db/books';
import { toggleFavorite } from '@/lib/db/quotes';
import { calcReadingProgress, formatDate } from '@/lib/utils';
import { BOOK_STATUS_LABELS } from '@/constants/colors';

const STATUS_VARIANT: Record<string, 'default' | 'success' | 'warning' | 'info'> = {
  want_to_read: 'default',
  reading: 'info',
  finished: 'success',
  paused: 'warning',
};

export default function BookDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { book, loading, error, refresh } = useBook(id);
  const { quotes, refresh: refreshQuotes } = useQuotes({ bookId: id });
  const [editingPage, setEditingPage] = useState(false);
  const [pageInput, setPageInput] = useState('');

  const handleSavePage = async () => {
    const page = parseInt(pageInput, 10);
    if (isNaN(page) || page < 0) return;
    await updateCurrentPage(id, page);
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setEditingPage(false);
    refresh();
  };

  const handleDelete = () => {
    Alert.alert(
      'Видалити книгу?',
      'Всі цитати та сесії читання також будуть видалені.',
      [
        { text: 'Скасувати', style: 'cancel' },
        {
          text: 'Видалити',
          style: 'destructive',
          onPress: async () => {
            await deleteBook(id);
            await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            router.back();
          },
        },
      ]
    );
  };

  const handleToggleFavorite = async (quoteId: string) => {
    await toggleFavorite(quoteId);
    refreshQuotes();
  };

  if (loading) return <LoadingSpinner fullScreen />;
  if (error || !book) {
    return (
      <EmptyState title="Книгу не знайдено" description={error ?? undefined} />
    );
  }

  const progress = calcReadingProgress(book.current_page, book.total_pages);

  return (
    <ScrollView className="flex-1 bg-gray-50 dark:bg-gray-900">
      {/* Hero */}
      <View className="bg-white dark:bg-gray-800 pb-6">
        <View className="flex-row items-start gap-4 px-4 pt-4">
          {/* Cover */}
          <View className="w-24 h-36 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-700 shadow-md">
            {book.cover_url ? (
              <Image
                source={{ uri: book.cover_url }}
                className="w-full h-full"
                resizeMode="cover"
              />
            ) : (
              <View className="w-full h-full items-center justify-center">
                <Text className="text-4xl">📖</Text>
              </View>
            )}
          </View>

          {/* Meta */}
          <View className="flex-1 gap-2">
            <Text className="text-xl font-bold text-gray-900 dark:text-white leading-6">
              {book.title}
            </Text>
            <Text className="text-base text-gray-500 dark:text-gray-400">
              {book.author}
            </Text>
            <Badge
              label={BOOK_STATUS_LABELS[book.status]}
              variant={STATUS_VARIANT[book.status]}
            />
            {book.genre && (
              <Text className="text-sm text-gray-400">{book.genre}</Text>
            )}
          </View>
        </View>

        {/* Progress */}
        {book.total_pages ? (
          <View className="px-4 mt-4 gap-2">
            <View className="flex-row justify-between items-center">
              <Text className="text-sm text-gray-500 dark:text-gray-400">
                Прогрес читання
              </Text>
              <Text className="text-sm font-semibold text-violet-700 dark:text-violet-400">
                {progress}%
              </Text>
            </View>
            <View className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <View
                className="h-full bg-violet-600 rounded-full"
                style={{ width: `${progress}%` }}
              />
            </View>
            <View className="flex-row justify-between">
              <Text className="text-xs text-gray-400">
                {book.current_page} стор.
              </Text>
              <Text className="text-xs text-gray-400">{book.total_pages} стор.</Text>
            </View>
          </View>
        ) : null}

        {/* Update page */}
        <View className="px-4 mt-4">
          {editingPage ? (
            <View className="flex-row gap-2">
              <TextInput
                className="flex-1 border border-violet-400 rounded-xl px-4 py-2 text-base text-gray-900 dark:text-white bg-white dark:bg-gray-700"
                keyboardType="numeric"
                placeholder="Поточна сторінка"
                placeholderTextColor="#9CA3AF"
                value={pageInput}
                onChangeText={setPageInput}
                autoFocus
              />
              <Button label="OK" size="sm" onPress={handleSavePage} />
              <Button
                label="✕"
                size="sm"
                variant="ghost"
                onPress={() => setEditingPage(false)}
              />
            </View>
          ) : (
            <Pressable
              onPress={() => {
                setPageInput(String(book.current_page));
                setEditingPage(true);
              }}
              className="flex-row items-center gap-2 bg-violet-50 dark:bg-violet-900 rounded-xl px-4 py-3 active:opacity-70"
            >
              <BookOpen size={18} color="#7C3AED" />
              <Text className="text-sm text-violet-700 dark:text-violet-300 font-medium">
                Оновити сторінку ({book.current_page})
              </Text>
              <Edit2 size={14} color="#7C3AED" className="ml-auto" />
            </Pressable>
          )}
        </View>
      </View>

      {/* Details */}
      <View className="mx-4 mt-4 bg-white dark:bg-gray-800 rounded-2xl p-4 gap-3">
        <Text className="text-base font-semibold text-gray-900 dark:text-white">
          Деталі
        </Text>
        {book.started_at && (
          <Row label="Почато" value={formatDate(book.started_at)} />
        )}
        {book.finished_at && (
          <Row label="Завершено" value={formatDate(book.finished_at)} />
        )}
        {book.isbn && <Row label="ISBN" value={book.isbn} />}
        {book.purchase_price && (
          <Row label="Вартість" value={`${book.purchase_price} грн`} />
        )}
        {book.purchase_date && (
          <Row label="Дата придбання" value={formatDate(book.purchase_date)} />
        )}
        <Row label="Додано" value={formatDate(book.created_at)} />
      </View>

      {/* Quotes */}
      <View className="mx-4 mt-4">
        <View className="flex-row items-center justify-between mb-3">
          <Text className="text-base font-semibold text-gray-900 dark:text-white">
            Цитати ({quotes.length})
          </Text>
          <Pressable
            onPress={() => router.push({ pathname: '/quote/add', params: { bookId: id } })}
            className="flex-row items-center gap-1 active:opacity-70"
          >
            <Plus size={16} color="#7C3AED" />
            <Text className="text-sm text-violet-700 font-medium">Додати</Text>
          </Pressable>
        </View>

        {quotes.length === 0 ? (
          <EmptyState
            title="Немає цитат"
            description="Додайте першу цитату з цієї книги"
          />
        ) : (
          quotes.map((q) => (
            <QuoteCard
              key={q.id}
              quote={q}
              onToggleFavorite={handleToggleFavorite}
            />
          ))
        )}
      </View>

      {/* Delete */}
      <View className="mx-4 mt-6 mb-8">
        <Button
          label="Видалити книгу"
          variant="danger"
          onPress={handleDelete}
          icon={<Trash2 size={16} color="#fff" />}
        />
      </View>
    </ScrollView>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View className="flex-row justify-between">
      <Text className="text-sm text-gray-500 dark:text-gray-400">{label}</Text>
      <Text className="text-sm text-gray-900 dark:text-white font-medium">{value}</Text>
    </View>
  );
}
