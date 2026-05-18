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
import { Heart, Plus, Search, X } from 'lucide-react-native';
import { QuoteCard } from '@/components/quotes/QuoteCard';
import { EmptyState } from '@/components/shared/EmptyState';
import { LoadingSpinner } from '@/components/shared/LoadingSpinner';
import { useQuotes } from '@/hooks/useQuotes';
import { toggleFavorite } from '@/lib/db/quotes';
import { QUOTE_TAGS } from '@/constants/colors';

export default function QuotesScreen() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | undefined>();
  const [favOnly, setFavOnly] = useState(false);

  const { quotes, loading, error, refresh } = useQuotes({
    search: search || undefined,
    tag: selectedTag,
    favorite: favOnly || undefined,
  });

  const handleToggleFavorite = async (id: string) => {
    await toggleFavorite(id);
    refresh();
  };

  return (
    <View className="flex-1 bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <View className="bg-white dark:bg-gray-900 px-4 pt-4 pb-2">
        <View className="flex-row items-center justify-between mb-3">
          <Text className="text-2xl font-bold text-gray-900 dark:text-white">Цитати</Text>
          <View className="flex-row gap-2">
            <Pressable
              onPress={() => setFavOnly((v) => !v)}
              className={`w-10 h-10 rounded-full items-center justify-center ${
                favOnly ? 'bg-red-100' : 'bg-gray-100 dark:bg-gray-800'
              }`}
            >
              <Heart
                size={18}
                color={favOnly ? '#EF4444' : '#9CA3AF'}
                fill={favOnly ? '#EF4444' : 'none'}
              />
            </Pressable>
            <Pressable
              onPress={() => router.push('/quote/add')}
              className="w-10 h-10 bg-violet-700 rounded-full items-center justify-center"
            >
              <Plus color="#fff" size={22} />
            </Pressable>
          </View>
        </View>

        {/* Search */}
        <View className="flex-row items-center bg-gray-100 dark:bg-gray-800 rounded-xl px-3 py-2 mb-3">
          <Search size={18} color="#9CA3AF" />
          <TextInput
            className="flex-1 ml-2 text-base text-gray-900 dark:text-white"
            placeholder="Пошук цитат..."
            placeholderTextColor="#9CA3AF"
            value={search}
            onChangeText={setSearch}
          />
          {search ? (
            <Pressable onPress={() => setSearch('')}>
              <X size={16} color="#9CA3AF" />
            </Pressable>
          ) : null}
        </View>

        {/* Tag chips */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View className="flex-row gap-2 pb-1">
            <Pressable
              onPress={() => setSelectedTag(undefined)}
              className={`px-4 py-1.5 rounded-full ${
                !selectedTag ? 'bg-violet-700' : 'bg-gray-100 dark:bg-gray-800'
              }`}
            >
              <Text
                className={`text-sm font-medium ${
                  !selectedTag ? 'text-white' : 'text-gray-600 dark:text-gray-300'
                }`}
              >
                Всі
              </Text>
            </Pressable>
            {QUOTE_TAGS.map((tag) => (
              <Pressable
                key={tag}
                onPress={() => setSelectedTag(selectedTag === tag ? undefined : tag)}
                className={`px-4 py-1.5 rounded-full ${
                  selectedTag === tag
                    ? 'bg-violet-700'
                    : 'bg-gray-100 dark:bg-gray-800'
                }`}
              >
                <Text
                  className={`text-sm font-medium ${
                    selectedTag === tag
                      ? 'text-white'
                      : 'text-gray-600 dark:text-gray-300'
                  }`}
                >
                  {tag}
                </Text>
              </Pressable>
            ))}
          </View>
        </ScrollView>
      </View>

      {loading ? (
        <LoadingSpinner />
      ) : error ? (
        <EmptyState
          title="Помилка завантаження"
          description={error}
          actionLabel="Спробувати знову"
          onAction={refresh}
        />
      ) : quotes.length === 0 ? (
        <EmptyState
          title="Немає цитат"
          description="Додайте першу цитату з улюбленої книги"
          actionLabel="Додати цитату"
          onAction={() => router.push('/quote/add')}
          icon={<Text className="text-5xl">💬</Text>}
        />
      ) : (
        <FlatList
          data={quotes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <QuoteCard
              quote={item}
              onToggleFavorite={handleToggleFavorite}
            />
          )}
          contentContainerStyle={{ padding: 16 }}
          refreshControl={
            <RefreshControl refreshing={loading} onRefresh={refresh} tintColor="#7C3AED" />
          }
        />
      )}
    </View>
  );
}
