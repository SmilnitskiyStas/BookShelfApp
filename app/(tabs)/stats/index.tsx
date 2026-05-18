import React, { useEffect, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { LoadingSpinner } from '@/components/shared/LoadingSpinner';
import { getBookStats } from '@/lib/db/books';
import { getQuotesCount } from '@/lib/db/quotes';
import { getTotalPagesRead, getCurrentStreak } from '@/lib/db/sessions';

type Stats = {
  total: number;
  reading: number;
  finished: number;
  want_to_read: number;
  paused: number;
  totalPages: number;
  quotesCount: number;
  streak: number;
};

export default function StatsScreen() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const [bookStats, totalPages, quotesCount, streak] = await Promise.all([
        getBookStats(),
        getTotalPagesRead(),
        getQuotesCount(),
        getCurrentStreak(),
      ]);
      setStats({ ...bookStats, totalPages, quotesCount, streak });
      setLoading(false);
    })();
  }, []);

  if (loading) return <LoadingSpinner fullScreen />;

  return (
    <ScrollView className="flex-1 bg-gray-50 dark:bg-gray-900">
      <View className="px-4 pt-4 pb-8 gap-4">
        <Text className="text-2xl font-bold text-gray-900 dark:text-white">
          Статистика
        </Text>

        {/* Streak */}
        <View className="bg-violet-700 rounded-2xl p-6 items-center gap-1">
          <Text className="text-5xl">🔥</Text>
          <Text className="text-4xl font-bold text-white mt-1">{stats?.streak}</Text>
          <Text className="text-violet-200 text-base">
            {stats?.streak === 1 ? 'день поспіль' : 'днів поспіль'}
          </Text>
        </View>

        {/* Main stats */}
        <View className="flex-row gap-3">
          <StatCard
            label="Прочитано книг"
            value={stats?.finished ?? 0}
            emoji="📚"
          />
          <StatCard
            label="Сторінок прочитано"
            value={stats?.totalPages ?? 0}
            emoji="📄"
          />
        </View>
        <View className="flex-row gap-3">
          <StatCard label="Цитат збережено" value={stats?.quotesCount ?? 0} emoji="💬" />
          <StatCard label="Читаю зараз" value={stats?.reading ?? 0} emoji="📖" />
        </View>

        {/* Library breakdown */}
        <View className="bg-white dark:bg-gray-800 rounded-2xl p-4 gap-3">
          <Text className="text-base font-semibold text-gray-900 dark:text-white">
            Бібліотека
          </Text>
          <StatRow label="Всього книг" value={stats?.total ?? 0} />
          <StatRow label="Хочу прочитати" value={stats?.want_to_read ?? 0} color="text-gray-500" />
          <StatRow label="Читаю" value={stats?.reading ?? 0} color="text-violet-600" />
          <StatRow label="Прочитав" value={stats?.finished ?? 0} color="text-green-600" />
          <StatRow label="Призупинено" value={stats?.paused ?? 0} color="text-yellow-600" />
        </View>
      </View>
    </ScrollView>
  );
}

function StatCard({
  label,
  value,
  emoji,
}: {
  label: string;
  value: number;
  emoji: string;
}) {
  return (
    <View className="flex-1 bg-white dark:bg-gray-800 rounded-2xl p-4 gap-1">
      <Text className="text-2xl">{emoji}</Text>
      <Text className="text-2xl font-bold text-gray-900 dark:text-white">{value}</Text>
      <Text className="text-xs text-gray-500 dark:text-gray-400">{label}</Text>
    </View>
  );
}

function StatRow({
  label,
  value,
  color = 'text-gray-900',
}: {
  label: string;
  value: number;
  color?: string;
}) {
  return (
    <View className="flex-row justify-between items-center">
      <Text className="text-sm text-gray-600 dark:text-gray-400">{label}</Text>
      <Text className={`text-sm font-semibold dark:text-white ${color}`}>{value}</Text>
    </View>
  );
}
