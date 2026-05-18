import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Heart } from 'lucide-react-native';
import { Quote } from '@/types/database';
import { tagsFromString } from '@/lib/utils';
import * as Haptics from 'expo-haptics';

type Props = {
  quote: Quote;
  bookTitle?: string;
  onToggleFavorite?: (id: string) => void;
  onPress?: () => void;
};

export function QuoteCard({ quote, bookTitle, onToggleFavorite, onPress }: Props) {
  const tags = tagsFromString(quote.tags);

  const handleFavorite = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onToggleFavorite?.(quote.id);
  };

  return (
    <Pressable
      onPress={onPress}
      className="bg-white dark:bg-gray-800 rounded-2xl p-4 mb-3 shadow-sm active:opacity-80"
    >
      <Text className="text-base text-gray-800 dark:text-gray-100 leading-6 italic">
        «{quote.text}»
      </Text>

      {bookTitle && (
        <Text className="text-sm text-violet-600 dark:text-violet-400 mt-2 font-medium">
          {bookTitle}
        </Text>
      )}

      {quote.page_number && (
        <Text className="text-xs text-gray-400 mt-0.5">
          Стор. {quote.page_number}
        </Text>
      )}

      {tags.length > 0 && (
        <View className="flex-row flex-wrap gap-1 mt-2">
          {tags.map((tag) => (
            <View key={tag} className="bg-violet-50 dark:bg-violet-900 px-2 py-0.5 rounded-full">
              <Text className="text-xs text-violet-700 dark:text-violet-300">{tag}</Text>
            </View>
          ))}
        </View>
      )}

      <Pressable
        onPress={handleFavorite}
        hitSlop={8}
        className="absolute top-4 right-4"
      >
        <Heart
          size={18}
          color={quote.is_favorite ? '#EF4444' : '#D1D5DB'}
          fill={quote.is_favorite ? '#EF4444' : 'none'}
        />
      </Pressable>
    </Pressable>
  );
}
