import React, { useState } from 'react';
import {
  FlatList,
  Pressable,
  RefreshControl,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Plus, Search, X } from 'lucide-react-native';
import { BookCard } from '@/components/books/BookCard';
import { EmptyState } from '@/components/shared/EmptyState';
import { LoadingSpinner } from '@/components/shared/LoadingSpinner';
import { useBooks, useBookSearch } from '@/hooks/useBooks';
import { BookStatus } from '@/types/database';
import { BOOK_STATUS_LABELS } from '@/constants/colors';

const FILTERS: { label: string; value: BookStatus | 'all' }[] = [
  { label: 'Всі', value: 'all' },
  { label: 'Читаю', value: 'reading' },
  { label: 'Хочу', value: 'want_to_read' },
  { label: 'Прочитав', value: 'finished' },
  { label: 'Пауза', value: 'paused' },
];

export default function LibraryScreen() {
  const router = useRouter();
  const [filter, setFilter] = useState<BookStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [searching, setSearching] = useState(false);

  const { books, loading, error, refresh } = useBooks(
    filter === 'all' ? undefined : filter
  );
  const { books: searchResults, loading: searchLoading } = useBookSearch(searchQuery);

  const displayBooks = searching && searchQuery ? searchResults : books;

  return (
    <View className="flex-1 bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <View className="bg-white dark:bg-gray-900 px-4 pt-4 pb-2">
        <View className="flex-row items-center justify-between mb-3">
          <Text className="text-2xl font-bold text-gray-900 dark:text-white">
            Моя бібліотека
          </Text>
          <Pressable
            onPress={() => router.push('/book/add')}
            className="w-10 h-10 bg-violet-700 rounded-full items-center justify-center active:bg-violet-800"
          >
            <Plus color="#fff" size={22} />
          </Pressable>
        </View>

        {/* Search */}
        <View className="flex-row items-center bg-gray-100 dark:bg-gray-800 rounded-xl px-3 py-2 mb-3">
          <Search size={18} color="#9CA3AF" />
          <TextInput
            className="flex-1 ml-2 text-base text-gray-900 dark:text-white"
            placeholder="Пошук книг..."
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={(t) => {
              setSearchQuery(t);
              setSearching(!!t);
            }}
          />
          {searchQuery ? (
            <Pressable onPress={() => { setSearchQuery(''); setSearching(false); }}>
              <X size={16} color="#9CA3AF" />
            </Pressable>
          ) : null}
        </View>

        {/* Filter chips */}
        {!searching && (
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-row gap-2 pb-1">
              {FILTERS.map((f) => (
                <Pressable
                  key={f.value}
                  onPress={() => setFilter(f.value)}
                  className={`px-4 py-1.5 rounded-full ${
                    filter === f.value
                      ? 'bg-violet-700'
                      : 'bg-gray-100 dark:bg-gray-800'
                  }`}
                >
                  <Text
                    className={`text-sm font-medium ${
                      filter === f.value
                        ? 'text-white'
                        : 'text-gray-600 dark:text-gray-300'
                    }`}
                  >
                    {f.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </ScrollView>
        )}
      </View>

      {/* List */}
      {loading || searchLoading ? (
        <LoadingSpinner />
      ) : error ? (
        <EmptyState
          title="Помилка завантаження"
          description={error}
          actionLabel="Спробувати знову"
          onAction={refresh}
        />
      ) : displayBooks.length === 0 ? (
        <EmptyState
          title={searching ? 'Нічого не знайдено' : 'Бібліотека порожня'}
          description={
            searching
              ? 'Спробуйте інший запит'
              : 'Додайте першу книгу, натиснувши +'
          }
          actionLabel={searching ? undefined : 'Додати книгу'}
          onAction={searching ? undefined : () => router.push('/book/add')}
          icon={<Text className="text-5xl">📚</Text>}
        />
      ) : (
        <FlatList
          data={displayBooks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <BookCard book={item} />}
          contentContainerStyle={{ padding: 16 }}
          refreshControl={
            <RefreshControl refreshing={loading} onRefresh={refresh} tintColor="#7C3AED" />
          }
        />
      )}
    </View>
  );
}
