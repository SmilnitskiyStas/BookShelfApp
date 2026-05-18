import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Settings } from 'lucide-react-native';
import { getBookStats } from '@/lib/db/books';
import { getQuotesCount } from '@/lib/db/quotes';
import { getCurrentStreak } from '@/lib/db/sessions';

export default function ProfileScreen() {
  const [stats, setStats] = useState({ finished: 0, quotes: 0, streak: 0 });

  useEffect(() => {
    (async () => {
      const [bookStats, quotes, streak] = await Promise.all([
        getBookStats(),
        getQuotesCount(),
        getCurrentStreak(),
      ]);
      setStats({ finished: bookStats.finished, quotes, streak });
    })();
  }, []);

  return (
    <ScrollView className="flex-1 bg-gray-50 dark:bg-gray-900">
      <View className="px-4 pt-4 pb-8 gap-4">
        {/* Header */}
        <View className="flex-row items-center justify-between">
          <Text className="text-2xl font-bold text-gray-900 dark:text-white">Профіль</Text>
          <Pressable className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-full items-center justify-center">
            <Settings size={20} color="#6B7280" />
          </Pressable>
        </View>

        {/* Avatar placeholder */}
        <View className="items-center gap-3 py-4">
          <View className="w-20 h-20 rounded-full bg-violet-100 dark:bg-violet-900 items-center justify-center">
            <Text className="text-4xl">👤</Text>
          </View>
          <View className="items-center">
            <Text className="text-lg font-bold text-gray-900 dark:text-white">
              Гість
            </Text>
            <Text className="text-sm text-gray-500 dark:text-gray-400">
              Локальний режим
            </Text>
          </View>
        </View>

        {/* Quick stats */}
        <View className="flex-row gap-3">
          <View className="flex-1 bg-white dark:bg-gray-800 rounded-2xl p-4 items-center gap-1">
            <Text className="text-2xl font-bold text-gray-900 dark:text-white">
              {stats.finished}
            </Text>
            <Text className="text-xs text-gray-500">Книг прочитано</Text>
          </View>
          <View className="flex-1 bg-white dark:bg-gray-800 rounded-2xl p-4 items-center gap-1">
            <Text className="text-2xl font-bold text-gray-900 dark:text-white">
              {stats.quotes}
            </Text>
            <Text className="text-xs text-gray-500">Цитат</Text>
          </View>
          <View className="flex-1 bg-white dark:bg-gray-800 rounded-2xl p-4 items-center gap-1">
            <Text className="text-2xl">🔥</Text>
            <Text className="text-2xl font-bold text-gray-900 dark:text-white">
              {stats.streak}
            </Text>
            <Text className="text-xs text-gray-500">Streak</Text>
          </View>
        </View>

        {/* Info */}
        <View className="bg-white dark:bg-gray-800 rounded-2xl p-4 gap-3">
          <Text className="text-base font-semibold text-gray-900 dark:text-white">
            Про додаток
          </Text>
          <Text className="text-sm text-gray-500 dark:text-gray-400 leading-5">
            BookShelf — ваш особистий цифровий щоденник читання. Ведіть облік книг,
            зберігайте цитати та відстежуйте прогрес.
          </Text>
          <Text className="text-xs text-gray-400">Версія 1.0.0 (MVP)</Text>
        </View>
      </View>
    </ScrollView>
  );
}
