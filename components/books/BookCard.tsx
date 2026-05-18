import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Book } from '@/types/database';
import { calcReadingProgress } from '@/lib/utils';
import { BOOK_STATUS_LABELS } from '@/constants/colors';

type Props = { book: Book };

const STATUS_COLORS: Record<string, string> = {
  want_to_read: 'bg-gray-400',
  reading: 'bg-violet-600',
  finished: 'bg-green-500',
  paused: 'bg-yellow-500',
};

export function BookCard({ book }: Props) {
  const router = useRouter();
  const progress = calcReadingProgress(book.current_page, book.total_pages);

  return (
    <Pressable
      onPress={() => router.push(`/book/${book.id}`)}
      className="flex-row gap-3 bg-white dark:bg-gray-800 rounded-2xl p-4 mb-3 shadow-sm active:opacity-80"
    >
      {/* Cover */}
      <View className="w-14 h-20 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-700">
        {book.cover_url ? (
          <Image
            source={{ uri: book.cover_url }}
            className="w-full h-full"
            resizeMode="cover"
          />
        ) : (
          <View className="w-full h-full items-center justify-center">
            <Text className="text-2xl">📖</Text>
          </View>
        )}
      </View>

      {/* Info */}
      <View className="flex-1 justify-between">
        <View>
          <Text
            className="text-base font-semibold text-gray-900 dark:text-white"
            numberOfLines={2}
          >
            {book.title}
          </Text>
          <Text className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            {book.author}
          </Text>
        </View>

        {/* Status + progress */}
        <View className="gap-1.5 mt-2">
          <View className="flex-row items-center gap-2">
            <View className={`w-2 h-2 rounded-full ${STATUS_COLORS[book.status]}`} />
            <Text className="text-xs text-gray-500 dark:text-gray-400">
              {BOOK_STATUS_LABELS[book.status]}
            </Text>
            {book.total_pages ? (
              <Text className="text-xs text-gray-400 ml-auto">
                {book.current_page}/{book.total_pages} стор.
              </Text>
            ) : null}
          </View>

          {book.status === 'reading' && book.total_pages ? (
            <View className="h-1.5 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
              <View
                className="h-full bg-violet-600 rounded-full"
                style={{ width: `${progress}%` }}
              />
            </View>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}
